/** Read-only sources used on THSRC's own station schedules and service status pages. */
const base = 'https://www.thsrc.com.tw'
export const codes = [
  'NanGang',
  'TaiPei',
  'BanQiao',
  'TaoYuan',
  'XinZhu',
  'MiaoLi',
  'TaiZhong',
  'ZhangHua',
  'YunLin',
  'JiaYi',
  'TaiNan',
  'ZuoYing',
]
export const statusURL = base + '/ArticleContent/3ec1c04f-d3de-45b1-becc-cba412d55123'

async function get(url, asText = false) {
  const response = await fetch(url, { signal: AbortSignal.timeout(15000) })
  if (!response.ok) throw new Error('THSRC HTTP ' + response.status)
  return asText ? response.text() : response.json()
}

export async function stationFeeds() {
  const result = []
  const queue = [...codes]
  async function station() {
    while (queue.length) {
      const code = queue.shift()
      const url = base + '/TimeTable/GetStationSchedule?station=' + code.toLowerCase()
      const data = await get(url)
      if (!data.DateStr) throw new Error('Station schedule format changed for ' + code)
      result[codes.indexOf(code)] = data
    }
  }
  await Promise.all([station(), station(), station()])
  return result
}

export function parseStatus(html) {
  const section = html.match(
    /<section\b[^>]*class=["'][^"']*\btrafficstatus-container\b[^"']*["'][^>]*>([\s\S]+?)<\/section>/i,
  )?.[1]
  const summary = section
    ?.replace(
      /<!--[\s\S]*?-->|<script\b[^>]*>[\s\S]*?<\/script>|<style\b[^>]*>[\s\S]*?<\/style>|<[^>]+>|&nbsp;/gi,
      ' ',
    )
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 400)
  if (!summary || !/[\u4e00-\u9fff]/.test(summary)) throw new Error('Unreadable status')
  return { normal: summary.includes('全線正常營運'), summary, checkedAt: Date.now() }
}

export async function network() {
  return parseStatus(await get(statusURL, true))
}

export function parseCrowds(response) {
  const date = String(response.UpdateTime).replaceAll('/', '-').replace(' ', 'T')
  const at = Date.parse(date + (date.length === 16 ? ':00' : '') + '+08:00')
  if (!Number.isFinite(at) || !Array.isArray(response.Data)) throw new Error('Unreadable crowd data')
  const hours = {}
  for (const entry of response.Data) {
    const i = codes.indexOf(entry.StationCode)
    const b = Number(entry.BoundStatus),
      h = Number(entry.Hour),
      dir = Number(entry.RunDirect)
    if (
      i < 0 ||
      !Number.isInteger(h) ||
      h < 0 ||
      h > 23 ||
      ![0, 1].includes(dir) ||
      !Number.isInteger(b) ||
      b < 1 ||
      b > 5
    )
      continue
    const data = (hours[h] ??= Array(codes.length * 2).fill(0))
    data[i * 2 + dir] = b
  }
  if (!Object.keys(hours).length) throw new Error('No station forecasts')
  return { at, hours }
}

export async function crowds() {
  return parseCrowds(await get(base + '/JSON/StationCrowdForecast.json'))
}
