import type { AlertMessage } from '../types/counter'

interface AlertProps {
  item: AlertMessage
  onClose: (id: string) => void
}

const styles: Record<AlertMessage['kind'], string> = {
  info: 'bg-blue-100 text-blue-800 border-blue-300',
  success: 'bg-green-100 text-green-800 border-green-300',
  warning: 'bg-yellow-100 text-yellow-800 border-yellow-300',
  error: 'bg-red-100 text-red-800 border-red-300',
}

export default function Alert({ item, onClose }: AlertProps) {
  return (
    <div
      role="status"
      className={`border rounded-xl px-4 py-3 flex items-start gap-3 shadow-sm ${styles[item.kind]}`}
    >
      <span className="mt-0.5 font-medium capitalize">{item.kind}:</span>
      <p className="flex-1">{item.text}</p>
      <button
        type="button"
        aria-label="Cerrar alerta"
        onClick={() => onClose(item.id)}
        className="px-2 py-1 rounded-lg border hover:opacity-80"
      >
        ×
      </button>
    </div>
  )
}
