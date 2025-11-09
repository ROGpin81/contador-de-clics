interface CounterControlsProps {
  onInc: () => void
  onDec: () => void
  onReset: () => void
}

export default function CounterControls({ onInc, onDec, onReset }: CounterControlsProps) {
  return (
    <div className="flex items-center justify-center gap-3">
      <button
        type="button"
        onClick={onDec}
        className="rounded-2xl border px-4 py-2 hover:bg-gray-50 active:scale-95"
      >
        − Disminuir
      </button>
      <button
        type="button"
        onClick={onInc}
        className="rounded-2xl bg-indigo-600 text-white px-5 py-2 shadow hover:bg-indigo-500 active:scale-95"
      >
        + Aumentar
      </button>
      <button
        type="button"
        onClick={onReset}
        className="rounded-2xl border px-4 py-2 hover:bg-gray-50 active:scale-95"
      >
        Reiniciar
      </button>
    </div>
  )
}
