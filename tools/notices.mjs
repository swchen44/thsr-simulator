import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

// Keep the static distribution self-contained when it is copied out of the repo.
const credit = `台灣高鐵模擬器 · Taiwan High Speed Rail Simulator

Independent simulation. Taiwan High Speed Rail Corporation supplies the station
timetables and publishes service information and station crowd forecasts.
https://www.thsrc.com.tw/
Computed train positions and driving behavior are simulator output.

Rail, water, land use, street and building data © OpenStreetMap contributors.
https://www.openstreetmap.org/copyright
Taiwan extract from https://download.geofabrik.de/asia/taiwan.html
Adapted OpenStreetMap data in the map, route and terrain/districts files
is available under the Open Data Commons Open Database License (ODbL) 1.0.
https://opendatacommons.org/licenses/odbl/1-0/
https://github.com/swchen44/thsr-simulator/tree/main/public/terrain/districts

10m Annual Land Use Land Cover (9-class), Impact Observatory, Microsoft
and Esri. Copernicus Sentinel-2 derived land classes, accessed 2026-12-19.
https://registry.opendata.aws/io-lulc/
https://www.impactobservatory.com/maps-for-good/
CC BY 4.0 https://creativecommons.org/licenses/by/4.0/
The low four bits of each terrain/cover byte contain 2025 class values
from 51Q and 51R, cropped, rotated into the station frame and sampled at 10 m.

Contains modified Copernicus Sentinel data 2025
https://sentinels.copernicus.eu/documents/247904/690755/Sentinel_Data_Legal_Notice
https://registry.opendata.aws/sentinel-2-l2a-cogs/
The high four bits of each cell are a derived vegetation score from
two dates of Sentinel-2 L2A red and near-infrared reflectance.
The simulator applies its own vegetation, colours and surface materials.

Mapzen Terrain Tiles, distributed through AWS Open Data.
Global ETOPO1 terrain data from the U.S. National Oceanic and Atmospheric
Administration. Global GMTED2010 and SRTM terrain data courtesy of the
U.S. Geological Survey.
https://registry.opendata.aws/terrain-tiles/
https://github.com/tilezen/joerd/blob/master/docs/attribution.md

Poly Haven textures and skies, converted for this project, CC0 1.0
https://creativecommons.org/publicdomain/zero/1.0/
https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky
https://polyhaven.com/a/qwantani_sunset
https://polyhaven.com/a/concrete_wall_007
https://polyhaven.com/a/aerial_grass_rock
https://polyhaven.com/a/asphalt_02
https://polyhaven.com/a/tiled_floor_001

The train preview, tree sprites, building facades and concourse glazing
were made with OpenAI image generation for this simulator. The train,
station, scenery and train sounds are generated in code, with selected architectural
meshes built in Blender. The Google Maps link opens an external map.

The chime and bilingual scripts were written for this simulator.
Arrival voices were synthesized offline with Kokoro-82M-v1.1-zh
(zf_008, zf_036 and af_sol), using the ONNX conversion. Model weights
are published under Apache-2.0 and are not bundled with the game.
https://huggingface.co/hexgrad/Kokoro-82M-v1.1-zh
https://huggingface.co/onnx-community/Kokoro-82M-v1.1-zh-ONNX
https://www.apache.org/licenses/LICENSE-2.0
Transfer references and generation instructions
https://github.com/swchen44/thsr-simulator/blob/main/docs/announcements.md

Runtime software, icons and fonts
`

const packages = [
  'react',
  'react-dom',
  'scheduler',
  'three',
  'lucide-react',
  '@fontsource/barlow-condensed',
  '@fontsource-variable/inter',
  '@fontsource-variable/roboto-mono',
]
const contents = [credit.trim()]
for (const name of packages) {
  const directory = resolve('node_modules', name)
  const { version } = JSON.parse(await readFile(resolve(directory, 'package.json'), 'utf8'))
  const license = await readFile(resolve(directory, 'LICENSE'), 'utf8')
  contents.push('='.repeat(72) + '\n' + name + ' ' + version + '\n\n' + license.trim())
}
await writeFile('public/THIRD-PARTY.txt', contents.join('\n\n').replaceAll('\r\n', '\n') + '\n')
