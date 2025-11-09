interface CounterDisplayProps {
  value: number
}

export default function CounterDisplay({ value }: CounterDisplayProps) {
  return (
    <div className="text-center">
      <p className="text-sm text-gray-500">Conteo actual</p>
      <p className="text-6xl font-black tracking-tight">{value}</p>
    </div>
  )
}
