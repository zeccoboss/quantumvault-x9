import { useCallback, useRef, useState } from 'react'
import ProgressBar from './ProgressBar'

type Props = {
  title: string
  subtitle: string
  accept?: string
  onVerified?: (file: File) => void
}

export default function UploadDropzone({ title, subtitle, accept, onVerified }: Props) {
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [fileName, setFileName] = useState<string | null>(null)
  const [progress, setProgress] = useState(0)
  const [status, setStatus] = useState<'idle' | 'uploading' | 'verified'>('idle')

  const simulate = useCallback(
    async (file: File) => {
      setFileName(file.name)
      setStatus('uploading')
      setProgress(0.08)

      for (let i = 0; i < 9; i++) {
        await new Promise((r) => setTimeout(r, 170 + Math.random() * 120))
        setProgress((p) => Math.min(0.95, p + 0.1 + Math.random() * 0.07))
      }

      await new Promise((r) => setTimeout(r, 260))
      setProgress(1)
      setStatus('verified')
      onVerified?.(file)
    },
    [onVerified],
  )

  const onPick = useCallback(
    (f?: File | null) => {
      if (!f) return
      void simulate(f)
    },
    [simulate],
  )

  return (
    <div
      className="glass-panel group cursor-pointer p-4 transition hover:border-vault-cyan/40"
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => {
        e.preventDefault()
      }}
      onDrop={(e) => {
        e.preventDefault()
        const f = e.dataTransfer.files?.[0]
        onPick(f)
      }}
      role="button"
      tabIndex={0}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="font-display text-sm tracking-[0.18em] text-white">{title}</div>
          <div className="mt-1 text-xs text-white/60">{subtitle}</div>
        </div>
        <div className="rounded-lg border border-vault-cyan/25 bg-black/30 px-2 py-1 font-terminal text-[10px] tracking-[0.2em] text-vault-cyan/90">
          {status === 'verified' ? 'ENCRYPTED UPLOAD COMPLETE' : status === 'uploading' ? 'UPLOADING…' : 'DROP FILE'}
        </div>
      </div>

      <div className="mt-3">
        {fileName ? (
          <div className="mb-2 flex items-center justify-between text-[11px] text-white/65">
            <span className="truncate font-terminal">{fileName}</span>
            <span className="font-terminal">{Math.round(progress * 100)}%</span>
          </div>
        ) : null}
        <ProgressBar value={status === 'idle' ? 0 : progress} />
      </div>

      <input
        ref={inputRef}
        type="file"
        className="hidden"
        accept={accept}
        onChange={(e) => onPick(e.target.files?.[0])}
      />
    </div>
  )
}

