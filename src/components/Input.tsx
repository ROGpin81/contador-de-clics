import type { ChangeEvent } from 'react'

export interface InputProps {
  id: string
  label: string
  value: string | number
  type?: 'text' | 'number'
  placeholder?: string
  onChange: (value: string) => void
  min?: number
  max?: number
  step?: number
}

export default function Input({
  id, label, value, type = 'text', placeholder,
  onChange, min, max, step
}: InputProps) {
  const handle = (e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value)

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-medium text-gray-700">{label}</label>
      <input
        id={id}
        value={value}
        onChange={handle}
        type={type}
        placeholder={placeholder}
        min={min}
        max={max}
        step={step}
        className="rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
      />
    </div>
  )
}
