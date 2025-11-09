import CounterDisplay from './CounterDisplay'
import CounterControls from './CounterControls'
import Input from './Input'
import Alert from './Alert'
import { useCounter } from '../hooks/useCounter'

export default function CounterCard() {
  const {
    value, increment, decrement, reset,
    setFromInput, alerts, setAlerts
  } = useCounter({ initial: 0, min: 0, step: 1 })

  return (
    <div className="w-full max-w-md mx-auto rounded-3xl border p-6 shadow-sm bg-white space-y-6">
      <h1 className="text-2xl font-bold">Contador de clics</h1>

      <CounterDisplay value={value} />

      <CounterControls onInc={increment} onDec={decrement} onReset={reset} />

      <div className="pt-2 border-t space-y-3">
        <Input
          id="set-value"
          label="Establecer valor manualmente"
          value={value}
          type="number"
          placeholder="Ej. 5"
          onChange={setFromInput}
          min={0}
        />
        <p className="text-xs text-gray-500">
          Valida: no permite menor que 0. Muestra alertas sin usar <code>alert()</code>.
        </p>
      </div>

      {alerts.length > 0 && (
        <div className="space-y-2">
          {alerts.map((a) => (
            <Alert
              key={a.id}
              item={a}
              onClose={(id) => setAlerts(prev => prev.filter(x => x.id !== id))}
            />
          ))}
        </div>
      )}
    </div>
  )
}
