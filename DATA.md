# Route, data and model notes

## Operating data

The [GitHub Pages edition](https://swchen44.github.io/thsr-simulator/) uses the included timetable for the entire session and makes no API requests. **Now** syncs the Taipei clock. For the data formats and instructions to update the bundled day, see the [developer guide](docs/data.md).

In the local edition the browser requests same-origin JSON from a small Node server. Only the three fixed endpoints below query the operator. The server joins concurrent requests to the same feed, caches validated results and backs off for 30 seconds after a failure. There is no API key or request for a user's location.

| Endpoint | Upstream source | Server cache | How the simulator uses it |
| --- | --- | --- | --- |
| `/api/schedule` | [THSRC station timetable](https://www.thsrc.com.tw/TimeTable/GetStationSchedule?station=taipei) for each of the 12 station codes | 15 min | Join consecutive legs by service number and sequence. Verify a common operating date, station order, times and termini. |
| `/api/status` | [THSRC service status](https://www.thsrc.com.tw/ArticleContent/3ec1c04f-d3de-45b1-becc-cba412d55123) | 60 s | Show the operator's network notice with the check time. Status expires after three minutes. |
| `/api/crowds` | [THSRC crowd forecast](https://www.thsrc.com.tw/JSON/StationCrowdForecast.json) | 5 min | Display 1–5 queue forecasts by direction and hour on the station board in Live mode, when the update is less than two hours old. |

The local edition uses the included schedule until a validated schedule for the current operating day arrives. The last valid day is kept while the page is open. The client checks status once a minute and the other feeds every five minutes. The upstream formats can change. [server/feeds.mjs](server/feeds.mjs) and [server/timetable.mjs](server/timetable.mjs) contain the adapters. Train movement never sends control inputs to the operator.

[The timetable engine](src/rail.ts) computes a speed profile for each leg, with acceleration and braking curves, estimated grades and speed limits. It fits simulated cruise speed to the scheduled running time, holds the train through its scheduled dwell and handles times after midnight. Times are seconds from the start of an operating date in UTC+8. A train's route coordinate is the centre of the consist in metres from Nangang, increasing southbound. Switching out of manual driving maps the current position back to timetable time.

For an express that would catch a local just before it reaches its platform, the engine adjusts the cruise speed curve to favour passing during the dwell. This keeps both endpoint times fixed. The tests sample same-direction train clearance every second across the bundled day. A new timetable or a manual run can produce different conflicts. The 3D view suppresses trains that would overlap on a single track.

[Manual driving](src/driving.ts) integrates traction, resistance, braking and grade. The estimated gradient spans the train's length. Speed protection and terminal braking are independent of optional station assistance. Overshoot recovery and the 8 m stopping window are game rules. Train separation, signalling, physics and safety logic are simplified.

## Route and rolling stock

- The [Railway Bureau](https://www.rb.gov.tw/zh-TW/main/main_28/20250505_152320/20251104_134001/20250505_180533/) describes the operating corridor and 700T. The simulated 12-car train measures 304 m with a 300 km/h maximum. The simulation covers scheduled passenger services between Nangang and Zuoying. No depot movements or future extensions are generated.
- [THSRC's 700T seating diagrams](https://en.thsrc.com.tw/ArticleContent/b4e47490-61e4-4512-b65e-3ef772ec3621/) inform the layout of the [977 selectable places](src/seating.ts), including the 66 business-class seats in car 6 and four wheelchair spaces in car 7. A and E face the windows. Car positions and seating direction depend on the direction of travel. The diagrams do not provide live seat availability.
- The [station reference plans](<https://www.xitun.taichung.gov.tw/media/1074237/22-%E5%8F%B0%E7%81%A3%E9%AB%98%E9%90%B5%E4%BA%A4%E9%80%9A%E4%BA%8B%E6%95%85%E6%95%B4%E9%AB%94%E9%98%B2%E6%95%91%E7%81%BD%E6%87%89%E8%AE%8A%E8%A8%88%E7%95%AB.pdf#page=29>) inform [the platform arrangements](src/layout.ts). Trackside architecture, roof structures, sign placement, surface materials and furniture are reconstructed. The model uses estimated track spacing, platform levels, crossover locations and train routings through stations.
- The main map paths come from OpenStreetMap relations [4500371 southbound](https://www.openstreetmap.org/relation/4500371) and [4500369 northbound](https://www.openstreetmap.org/relation/4500369). The December 2026 southbound relation had a gap at Songshan. The builder connects it using [way 877532242](https://www.openstreetmap.org/way/877532242) when the relation is disconnected. The mapped southbound path measures 350,126 m end to end, including terminal tails. Station markers span 348,533 m. Structure tags indicate approximately 64.9 km underground and 258.5 km on bridges or viaducts. These figures describe this data extract.
- The scene interpolates a local TWD97 TM2 alignment (EPSG 3826) at 50 m intervals. The map preserves separate mapped paths and traces station loops for intermediate stops between Taoyuan and Tainan. The 3D renderer derives both lines and station lanes from a common reference curve. The vertical profile smooths sampled surface elevations and interpolates over tunnels and bridges. Building outlines provide location, size and orientation for scenery near the tracks. Distant land cover, vegetation and some structures are procedural.

## Geographic rebuild

All output files are included. These tools are optional and may download substantial data. Run the following from the repository root with Python 3.12 in a virtual environment. Allow repeated processing of a Taiwan PBF and space for intermediate files.

1. Install the dependencies with `python -m pip install -r tools/requirements.txt`.
2. Place the [Geofabrik Taiwan extract](https://download.geofabrik.de/asia/taiwan.html) at `scratch/taiwan.osm.pbf`. The bundled files were generated from the December 2026 extract. The scripts cache intermediate results in `scratch/`. Use a fresh cache when changing extracts. Station loop way IDs can change, so check the references in `local_map.py` after an update.
3. Run the tools in dependency order. Elevation tiles and route relations download when missing.

```sh
python tools/elevation.py
python tools/track.py
python tools/geography.py
python tools/relief.py
python tools/map_detail.py
python tools/corridor.py
python tools/local_map.py
python tools/districts.py
python tools/district_cover.py
npm test
npm run build
```

The derived databases are in [src/data/](src/data/) and [public/terrain/](public/terrain/). OpenStreetMap-derived track, platform, street, place, land use and building data are available under the [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/), © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). The adaptations and their generation steps are included here. [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) provide the relief and height grid. See [terrain credits](https://github.com/tilezen/joerd/blob/master/docs/attribution.md).

## Station districts

The [station guide](docs/stations.md) describes the local coordinate frame, transfer stations, architectural references and rebuild process. The [12 district files](public/terrain/districts/) include 4,617 general building footprints, 4,691 road and footpath segments, 110 connecting railway sections and 1,165 area polygons from the December 2026 [Geofabrik Taiwan extract](https://download.geofabrik.de/asia/taiwan.html). © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). The builder filters underground features and duplicate solids, clips and simplifies geometry, estimates missing dimensions and quantizes coordinates.

The [cover grids](public/terrain/cover/) are separate from the OpenStreetMap data. The lower four bits of each cell preserve a class from **10m Annual Land Use Land Cover (9-class)** by [Impact Observatory, Microsoft and Esri](https://www.impactobservatory.com/maps-for-good/), accessed 2026-12-19 via the [AWS Open Data Registry](https://registry.opendata.aws/io-lulc/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The builder crops and rotates windows of the 2025 51Q and 51R tiles and samples the nearest class. Ground colours and textures are chosen by the renderer.

**Contains modified Copernicus Sentinel data 2025**. The upper four bits store a vegetation index computed from two [Sentinel-2 Level-2A](https://registry.opendata.aws/sentinel-2-l2a-cogs/) dates per station. See the [Sentinel data notice](https://sentinels.copernicus.eu/documents/247904/690755/Sentinel_Data_Legal_Notice). The dates, calculations and quantization are in [district_cover.py](tools/district_cover.py). External [Google Maps URLs](https://developers.google.com/maps/documentation/urls/get-started) let players compare the location. The project distributes no Google imagery or meshes.

## Art and audio

The [solar model](src/solar.ts) implements the [NOAA solar position equations](https://gml.noaa.gov/grad/solcalc/solareqns.PDF) for the train's coordinates, service date and local time. Sunrise and twilight are approximate. Day and evening panoramas blend in the sky shader as the direction and colour of sunlight change.

The 700T exterior and interiors, station districts, rails, viaducts and tunnel meshes are generated in [src/scene/](src/scene/). The [Blender generator](tools/landmarks.py) builds four [GLB assets](public/models/). [Poly Haven](https://polyhaven.com/) supplied CC0 skies, tile, concrete, grass and asphalt maps. Image generation was used for the [train preview](public/700t.webp), [tree atlas](public/surfaces/trees.webp), [housing](public/surfaces/facade.webp), [office glass](public/surfaces/office.webp) and [concourse glazing](public/surfaces/concourse.webp). Geometry and lighting are rendered in real time.

The [audio engine](src/audio.ts) uses [synthesis code](public/audio/rail.js) in an AudioWorklet, with a main-thread fallback. Its inputs include speed, power, brake force, door position, camera, tunnel state and nearby trains. There are no captured train recordings.

The [arrival clips](public/audio/pa/) use original [bilingual scripts](src/data/announcements.json) and a three-note chime composed for the simulator. The [offline generator](tools/announcements.py) uses [Kokoro-82M v1.1 zh](https://huggingface.co/hexgrad/Kokoro-82M-v1.1-zh) via the [ONNX conversion](https://huggingface.co/onnx-community/Kokoro-82M-v1.1-zh-ONNX/tree/6cc0f0d2ebe369a68b0df87c2b65c1af8c0ac3e3). Mandarin blends zf_008 and zf_036. English uses af_sol. Only rendered audio ships with the game. The [audio guide](docs/announcements.md) includes the voice settings and sources for the transfer hints.

The [distribution credits](public/THIRD-PARTY.txt) include texture links and full runtime software, icon and font notices.
