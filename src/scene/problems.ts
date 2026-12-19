import { clockText, stations } from '../rail.ts'
import type { Simulator, Translate } from '../sim.ts'

export type SceneStage = 'webgl' | 'module' | 'terrain' | 'init' | 'render' | 'station'
type AssetFailure = 'download' | 'timeout' | 'invalid'
type Cause = AssetFailure | 'webgl' | 'lost' | 'shader' | 'memory' | 'module' | 'engine'

export class SceneError extends Error {
  kind: Cause
  file?: string
  status?: number
  constructor(kind: Cause, detail: string, file?: string, status?: number) {
    super(detail)
    this.kind = kind
    this.file = file?.replace(/^\.\//, '')
    this.status = status
  }
}

// Keep the filename even when fetch only reports "Failed to fetch". Abort
// requests for an abandoned scene without blaming connectivity or the GPU.
export async function sceneFile<T>(
  path: string,
  read: (response: Response) => Promise<T>,
  signal?: AbortSignal,
) {
  if (signal?.aborted) throw signal.reason
  const task = new AbortController()
  const cancel = () => task.abort()
  signal?.addEventListener('abort', cancel)
  const timer = setTimeout(cancel, 25000)
  try {
    const response = await fetch(path, { signal: task.signal })
    if (!response.ok) throw new SceneError('download', 'HTTP ' + response.status, path, response.status)
    if (response.headers?.get('content-type')?.includes('text/html'))
      throw new SceneError('invalid', 'Received HTML instead of scene data', path)
    return await read(response)
  } catch (error) {
    if (signal?.aborted || error instanceof SceneError) throw error
    if (task.signal.aborted) throw new SceneError('timeout', 'Request timed out after 25 s', path)
    const kind = error instanceof SyntaxError || error instanceof RangeError ? 'invalid' : 'download'
    throw new SceneError(kind, String(error), path)
  } finally {
    clearTimeout(timer)
    signal?.removeEventListener('abort', cancel)
  }
}

function classify(error: unknown, stage: SceneStage): Cause {
  const message = String(error)
  if (/out of (?:video |graphics |gpu )?memory|out_of_memory|array buffer allocation failed/i.test(message))
    return 'memory'
  if (error instanceof SceneError) return error.kind
  if (/shader (?:compile|link|error)|shader.*failed to compile/i.test(message)) return 'shader'
  if (stage === 'webgl') return 'webgl'
  if (
    stage === 'module' ||
    /dynamically imported module|importing a module script|loading chunk/i.test(message)
  )
    return 'module'
  return 'engine'
}

// Keep the useful browser message but exclude URLs, local paths, query strings
// and stack traces from the copyable report.
function clean(message: string) {
  return message
    .split(/\r?\n/, 1)[0]
    .replace(/(?:https?|file):\/\/[^\s)]+/gi, (value) => {
      try {
        const name = new URL(value).pathname.split('/').pop()
        return name && /^[\w.-]+\.(js|bin|json|glb|webp)$/.test(name) ? name : '[URL]'
      } catch {
        return '[URL]'
      }
    })
    .replace(/[a-z]:[\\/][^\n]*/gi, '[path]')
    .replace(/(?:^|\s)\/(?:Users|home|private|var)\/\S+/gi, ' [path]')
    .replace(/[?#]\S+/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 320)
}

export function sceneReport(error: unknown, stage: SceneStage, sim: Simulator) {
  const kind = classify(error, stage)
  const file = error instanceof SceneError && error.file ? clean(error.file) : undefined
  const status = error instanceof SceneError ? error.status : undefined
  const message = clean(error instanceof SceneError ? error.message : String(error))
  const offline =
    !status &&
    (kind === 'download' || kind === 'module' || kind === 'timeout') &&
    globalThis.navigator?.onLine === false
  const { visit, driver } = sim
  const position = visit
    ? ['station', stations[visit.i].en, visit.spot, visit.light].join(' / ')
    : [sim.selected.id, clockText(sim.time, true), sim.mode, sim.camera, sim.rate + 'x'].join(' / ')
  const stop = driver && (driver.atPlatform ? driver.service.stops[driver.stop] : driver.next)
  const quality = [sim.quality, sim.rendering.preset].filter(Boolean).join(' / ')
  const text = [
    'THSR 3D | ' + stage + (stage === kind ? '' : ' / ' + kind) + (offline ? ' / offline' : ''),
    [file, message].filter(Boolean).join(' · '),
    [sim.date, position, quality].join(' | '),
    !visit &&
      driver &&
      stop &&
      [
        stations[stop.i].en,
        driver.atPlatform ? 'platform' : driver.distance.toFixed(1) + ' m',
        driver.assisted ? 'assist' : 'manual',
      ].join(' / '),
  ]
    .filter(Boolean)
    .join('\n')
  return { stage, kind, status, offline, file, message, text, station: visit?.i }
}

export type SceneReport = ReturnType<typeof sceneReport>

export function sceneAdvice(report: SceneReport, tr: Translate, touch: boolean) {
  const { kind, offline, status, stage } = report
  const gpu = ['webgl', 'lost', 'memory', 'shader'].includes(kind)
  const reload = !offline && (kind === 'module' || kind === 'invalid' || status === 404)
  const copy = tr(
    'If it happens again, copy the details for the developer.',
    '若再發生，請複製診斷資訊給開發者。',
  )
  const update = touch
    ? tr(
        'If you opened the link in an app, try Safari or Chrome. Check for system updates.',
        '若在 App 內開啟，請改用 Safari 或 Chrome，並檢查系統更新。',
      )
    : tr(
        'Update your browser and graphics driver, then restart the browser.',
        '更新瀏覽器和顯示卡驅動程式，再重新啟動瀏覽器。',
      )
  const result = (title: string, reason: string, first: string, second = copy) => ({
    title,
    reason,
    steps: [first, second],
    gpu,
    reload,
  })
  if (offline)
    return result(
      tr('3D offline', '3D 連線中斷'),
      tr(
        'The browser reports it is offline. A file needed for this view could not load.',
        '瀏覽器顯示目前離線，無法取得這個場景需要的檔案。',
      ),
      tr('Reconnect to the internet, then retry 3D.', '恢復網路連線後，按「重試 3D」。'),
    )
  switch (kind) {
    case 'webgl':
      return result(
        tr('WebGL 2 unavailable', 'WebGL 2 無法啟動'),
        tr(
          'The browser could not start WebGL 2, which draws the 3D scene.',
          '瀏覽器無法啟動繪製 3D 所需的 WebGL 2。',
        ),
        touch
          ? tr('Close other 3D tabs, then retry in Eco mode.', '先關閉其他使用 3D 的分頁，再用省電模式重試。')
          : tr(
              'In Chrome or Edge, search Settings for graphics acceleration. Enable it and restart the browser.',
              '使用 Chrome 或 Edge 時，在設定搜尋「圖形加速」，開啟後重新啟動瀏覽器。',
            ),
        update,
      )
    case 'lost':
    case 'memory':
      return result(
        kind === 'lost' ? tr('3D interrupted', '3D 繪圖中斷') : tr('Out of memory', '3D 記憶體不足'),
        kind === 'lost'
          ? tr(
              'The browser lost the WebGL connection during drawing. The cause may be temporary.',
              '瀏覽器在繪圖途中失去了 WebGL 連線，可能是暫時中斷。',
            )
          : tr(
              'The browser could not allocate enough memory for the scene.',
              '瀏覽器無法分配場景所需的記憶體。',
            ),
        tr(
          'Close other 3D tabs or pause GPU-intensive apps, then retry in Eco mode.',
          '關閉其他 3D 分頁，或暫停高負載的圖形工作，再用省電模式重試。',
        ),
        update,
      )
    case 'shader':
      return result(
        tr('3D shader failed', '3D 著色器失敗'),
        tr('A graphics program failed to compile or link.', '瀏覽器無法編譯或連結繪圖程式。'),
        tr('Try Eco mode to reduce graphics effects.', '使用省電模式重試，減少圖形特效。'),
        update,
      )
    case 'module':
      return result(
        tr('3D module failed', '3D 程式載入失敗'),
        tr(
          'The 3D module did not load. An older tab may be requesting a previous version.',
          '無法載入 3D 程式。先前開啟的分頁可能仍在讀取舊版本。',
        ),
        tr(
          'Check your connection and reload the page to get the current version.',
          '確認網路連線，再重新載入網頁以取得最新版本。',
        ),
      )
    case 'invalid':
      return result(
        tr('Invalid 3D file', '3D 檔案異常'),
        tr('The scene file is incomplete or has the wrong format.', '收到的場景檔案不完整或格式不符。'),
        tr('Reload the page to fetch the current files.', '重新載入網頁，取得目前版本的場景檔案。'),
      )
    case 'timeout':
      return result(
        tr('3D timed out', '3D 下載逾時'),
        tr('The download took more than 25 seconds.', '場景檔案下載超過 25 秒。'),
        tr('Check your internet connection and retry 3D in a moment.', '確認網路連線，稍後按「重試 3D」。'),
      )
    case 'download':
      if (status === 404)
        return result(
          tr('File missing (404)', '找不到檔案 (404)'),
          tr('The server could not find a required file.', '伺服器找不到場景所需的檔案。'),
          tr(
            'Reload the page. If the file is still missing, the site needs a fix.',
            '請重新載入網頁。若同一檔案仍找不到，需要由網站端修復。',
          ),
        )
      if (status && status >= 500)
        return result(
          tr('Server error', '伺服器異常') + ' (' + status + ')',
          tr('The server could not provide a scene file.', '伺服器暫時無法提供場景檔案。'),
          tr('Wait a moment, then retry 3D.', '請稍候再按「重試 3D」。'),
        )
      return result(
        tr('3D download failed', '3D 下載失敗'),
        status
          ? tr('The server rejected the request.', '伺服器拒絕了檔案請求。') + ' (HTTP ' + status + ')'
          : tr('The browser could not download a scene file.', '瀏覽器無法下載場景檔案。'),
        tr('Check your internet connection and retry 3D in a moment.', '確認網路連線，稍後按「重試 3D」。'),
      )
    case 'engine':
      return result(
        tr('3D scene error', '3D 程式錯誤'),
        stage === 'station'
          ? tr('An error occurred while drawing the station.', '程式繪製站外場景時發生錯誤。')
          : stage === 'render'
            ? tr(
                'The game hit an error drawing this trip. The map and driving controls still work.',
                '遊戲繪製行車場景時出錯，仍可用地圖和儀表繼續行駛。',
              )
            : tr('An error occurred while preparing the scene.', '程式建立 3D 場景時發生錯誤。'),
        tr(
          'Retry 3D. You can keep your current graphics settings.',
          '請按「重試 3D」。可以保留目前的畫質設定。',
        ),
      )
  }
}
