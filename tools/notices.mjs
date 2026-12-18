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
The adapted OpenStreetMap data in the map and route files is available under
the Open Data Commons Open Database License (ODbL) 1.0.
https://opendatacommons.org/licenses/odbl/1-0/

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

The train preview illustration, tree sprites and facade texture were made with
OpenAI image generation for this simulator. The train, station and scenery
meshes and sound synthesis are built in code.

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
