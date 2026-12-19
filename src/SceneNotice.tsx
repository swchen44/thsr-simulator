import { useRef, useState } from 'react'
import { Check, ChevronRight, Copy, Leaf, RefreshCcw, TriangleAlert, X } from 'lucide-react'
import type { SimProps } from './Controls.tsx'
import { sceneAdvice, type SceneReport } from './scene/problems.ts'

export function SceneNotice({ sim, report, retry }: SimProps & { report: SceneReport; retry: () => void }) {
  const { tr } = sim
  const dialog = useRef<HTMLDialogElement>(null)
  const output = useRef<HTMLTextAreaElement>(null)
  const [copied, setCopied] = useState<'copied' | 'selected'>()
  const { title, reason, steps, gpu, reload } = sceneAdvice(report, tr, sim.touch)
  const eco = gpu && sim.quality !== 'eco'
  const help = tr('Troubleshoot', '處理方式')
  const again = tr('Retry 3D', '重試 3D')
  const show = () => {
    if (!sim.visit && sim.mode === 'drive' && !sim.paused) sim.togglePause()
    setCopied(undefined)
    dialog.current?.showModal()
  }
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(report.text)
      setCopied('copied')
    } catch {
      output.current?.focus()
      output.current?.select()
      setCopied('selected')
    }
  }
  return (
    <>
      <div className={sim.visit ? 'tour-error' : 'hud cameras fallback-notice'}>
        <button
          className="scene-cause"
          onClick={show}
          aria-haspopup="dialog"
          aria-label={title + ' · ' + help}
        >
          <TriangleAlert />
          <strong role="status">{title}</strong>
          <em>{help}</em>
          <ChevronRight />
        </button>
        <button className="retry-scene" onClick={retry} aria-label={again}>
          <RefreshCcw />
          {again}
        </button>
      </div>
      <dialog
        ref={dialog}
        className="modal panel scene-help"
        aria-labelledby="scene-title"
        aria-describedby="scene-reason"
        onKeyDown={(e) => e.stopPropagation()}
      >
        <div className="modal-heading">
          <h2 id="scene-title">
            <TriangleAlert />
            {title}
          </h2>
          <button
            type="button"
            className="icon-button close"
            aria-label={tr('Close', '關閉')}
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        <div className="scene-help-body">
          <p id="scene-reason">{reason}</p>
          {report.file && <code>{report.file}</code>}
          <ol>
            {steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          {gpu && (
            <p className="scene-hint">
              {eco
                ? tr(
                    'Eco sets a 30 FPS limit and stays on until you change it in Settings.',
                    '省電模式會限制在 30 FPS，並儲存這項選擇。可在設定改回原畫質。',
                  )
                : tr('Eco is already on. Use Retry 3D.', '目前已使用省電模式，直接按「重試 3D」即可。')}
            </p>
          )}
          {reload && (
            <p className="scene-hint">
              {tr('Reloading the page resets the current session.', '重新載入網頁會重設目前行程。')}
            </p>
          )}
          {!sim.visit && sim.mode === 'drive' && sim.paused && (
            <p className="scene-hint">
              {tr('Driving is paused. Tap Resume when ready.', '駕駛已暫停，準備好後按「繼續行駛」。')}
            </p>
          )}
          <label className="scene-output" htmlFor="scene-info">
            {tr('Diagnostic details', '診斷資訊')}
          </label>
          <textarea ref={output} id="scene-info" rows={6} readOnly value={report.text} />
        </div>
        <div className="scene-actions">
          <button className="copy-info" onClick={copy} aria-live="polite">
            {copied === 'copied' ? <Check /> : <Copy />}
            {copied === 'copied'
              ? tr('Copied', '已複製')
              : copied === 'selected'
                ? tr('Copy manually', '請手動複製')
                : tr('Copy details', '複製資訊')}
          </button>
          <button className={eco || reload ? 'secondary' : 'primary'} onClick={retry}>
            <RefreshCcw />
            {again}
          </button>
          {eco && (
            <button
              className="primary"
              onClick={() => {
                sim.setQuality('eco')
                retry()
              }}
            >
              <Leaf />
              {tr('Retry in Eco', '省電模式重試')}
            </button>
          )}
          {reload && (
            <button className="primary" onClick={() => location.reload()}>
              {tr('Reload page', '重新載入網頁')}
            </button>
          )}
        </div>
      </dialog>
    </>
  )
}
