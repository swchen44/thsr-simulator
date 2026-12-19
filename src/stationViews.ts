import { geoAt, stations } from './rail.ts'
import { halfSpacing } from './layout.ts'

// All distances are metres in each station's local frame. X points right
// looking southbound, Y is height over the plaza, Z points back up the line.
export type Point = [number, number, number]
export type Viewpoint = { zh: string; en: string; aim: Point; eye: Point; street?: boolean }

function view(zh: string, en: string, aim: Point, eye: Point): Viewpoint {
  return { zh, en, aim, eye }
}
const plaza = (aim: Point, eye: Point) => view('站前', 'Entrance', aim, eye)
const aerial = (aim: Point, eye: Point) => view('鳥瞰', 'Aerial', aim, eye)
// Account for the 15–35 cm raised paving under a standing visitor.
const street = (aim: Point, eye: Point): Viewpoint => ({
  ...view('行人', 'Street level', aim, eye),
  street: true,
})

export const stationViews = [
  [
    plaza([-38, 63, -77], [-241, 28, 44]),
    aerial([-24, 30, -62], [214, 282, 265]),
    view('南港雙塔', 'Twin towers', [-32, 65, -83], [-175, 139, -311]),
    view('南興公園', 'Nanxing Park', [65, 12, -27], [150, 40, 26]),
    street([-67, 11.8, -80], [-100, 1.84, -73]),
  ],
  [
    plaza([14, 20, 6], [-143, 21, 64]),
    aerial([-27, 35, -34], [295, 323, 265]),
    view('新光摩天大樓', 'Shin Kong Tower', [-204, 120, -140], [117, 117, -86]),
    view('京站', 'Q Square', [191, 28, 36], [67, 42, 96]),
    street([-36, 12, 3], [-71, 1.86, 16]),
  ],
  [
    plaza([79, 47, 1], [-114, 25, 59]),
    aerial([8, 39, -8], [-156, 312, 373]),
    view('市民廣場', 'Civic Plaza', [-109, 25, 8], [80, 185, 162]),
    view('板信雙子星', 'Panhsin Twin Towers', [-52, 82, -180], [203, 104, -113]),
    street([21, 10.4, 28], [-24, 1.83, 23]),
  ],
  [
    plaza([-29, 8, 2], [-103, 6, 27]),
    aerial([98, 8, 42], [-220, 246, 281]),
    view('機捷 A18', 'Airport MRT A18', [102, 14, 14], [8, 42, 165]),
    view('華泰名品城', 'Gloria Outlets', [189.6, 3.65, -19.6], [165, 7.67, -22]),
    street([-38, 6.2, 3], [-63, 1.86, -4]),
  ],
  [
    plaza([-33, 14, -7], [-139, 8, 11]),
    aerial([8, 17, 0], [-235, 216, -259]),
    view('六家車站', 'Liujia Station', [66, 8, -97], [129, 12, -60]),
    view('暐順經貿大樓', '6+ Plaza', [185, 48, -127], [59, 49, -271]),
    street([-41, 8.9, -10], [-70, 1.99, -5]),
  ],
  [
    plaza([37, 11, -20], [104, 7, -11]),
    aerial([-63, 8, -65], [193, 241, 248]),
    view('豐富車站', 'Fengfu Station', [-137, 9, -14], [-92, 12, -48]),
    view('客家圓樓', 'Hakka Round House', [-118, 9, -316], [-73, 29, -266]),
    street([43, 7.2, -17], [78, 1.83, -13]),
  ],
  [
    plaza([-37, 10, 43], [-110, 6.2, 13]),
    aerial([10, 16, -91], [-254, 274, -386]),
    view('新烏日車站', 'Xinwuri Station', [143, 12, -305], [181, 12, -361]),
    view('捷運綠線', 'MRT Green Line', [135, 10, -238], [177, 25, -149]),
    street([-45, 7.2, 50], [-72, 1.86, 54]),
  ],
  [
    plaza([64, 9, -25], [119, 6, -14]),
    aerial([40, 14, -29], [276, 211, 202]),
    view('花園廣場', 'Garden Plaza', [118, 6, -26], [174, 46, -87]),
    view('馥御花園酒店', 'Floramos Hotel', [238, 20, -39], [154, 16, -76]),
    street([65, 6.5, -28], [91, 1.99, -38]),
  ],
  [
    plaza([-44, 10, -18], [-102, 6, 7]),
    aerial([-29, 9, -9], [-282, 190, -259]),
    view('曲線廊柱', 'Curved colonnade', [-51, 6, -33], [-70, 5.4, -72]),
    view('站前綠廊', 'Greenway', [-135, 4, -11], [-195, 29, 29]),
    street([-61, 8.8, -18], [-88, 1.86, -21]),
  ],
  [
    plaza([87, 9, -5], [166, 6, 5]),
    aerial([41, 14, 12], [273, 202, -242]),
    view('五分車', 'Sugar railway', [118, 2.5, 136], [143, 5.1, 114]),
    view('轉乘空橋', 'Skybridge', [32, 8, -4], [37, 15, 61]),
    street([98, 6.8, -5], [136, 1.84, -9]),
  ],
  [
    plaza([72, 9, 16], [132, 6.5, 42]),
    aerial([-43, 14, 7], [195, 256, 299]),
    view('沙崙車站', 'Shalun Station', [49, 11, -94], [107, 9, -127]),
    view('三井購物中心', 'Mitsui Outlet Park', [-180, 11, 17], [-264, 12, 87]),
    street([80, 7, 14], [110, 1.86, 21]),
  ],
  [
    plaza([-42, 16, -12], [-134, 8, 17]),
    aerial([-15, 18, 66], [-264, 237, 328]),
    view('新左營車站', 'Xinzuoying Station', [85, 15, -15], [173, 14, -50]),
    view('彩虹市集', 'Rainbow Bazaar', [-61, 16, 128], [-143, 14, 84]),
    street([-53.5, 13.2, -14], [-109, 1.85, -24]),
  ],
] satisfies Viewpoint[][]

export function stationSlug(i: number) {
  return stations[i].en.toLowerCase()
}
export function mapsURL(i: number, spot = 0) {
  const { lat, lon, m } = stations[i]
  let center = lat + ',' + lon
  const view = stationViews[i]?.[spot]
  if (spot > 1 && view) {
    // Rotate the landmark offset into local east/north metres. The line's
    // centre is half the track spacing to the right of the southbound path.
    const [x, , z] = view.street ? view.eye : view.aim
    const a = geoAt(m - 25),
      b = geoAt(m + 25),
      base = geoAt(m)
    const phi = (lat * Math.PI) / 180
    const northScale = 110574 + 1116 * Math.sin(phi) ** 2
    const eastScale = 111380 * Math.cos(phi)
    const bearing = Math.atan2((b.lon - a.lon) * eastScale, (b.lat - a.lat) * northScale)
    const dx = (x + halfSpacing) * Math.cos(bearing) - z * Math.sin(bearing)
    const dy = -(x + halfSpacing) * Math.sin(bearing) - z * Math.cos(bearing)
    center = (base.lat + dy / northScale).toFixed(6) + ',' + (base.lon + dx / eastScale).toFixed(6)
  }
  // A direct panorama may open an empty screen on a pedestrian plaza.
  // Start on the satellite map and request the available Street View layer.
  const params = new URLSearchParams({
    api: '1',
    map_action: 'map',
    center,
    zoom: view?.street ? '19' : spot > 1 ? '18' : '17',
    basemap: 'satellite',
  })
  if (view?.street) params.set('layer', 'streetview')
  return 'https://www.google.com/maps/@?' + params.toString()
}
