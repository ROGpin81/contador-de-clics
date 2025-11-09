import { useCallback, useMemo, useState } from 'react'
import type { AlertMessage } from '../types/counter'

interface UseCounterOptions {
  initial?: number
  min?: number
  max?: number
  step?: number
}

export function useCounter(options: UseCounterOptions = {}) {
  const { initial = 0, min = 0, max, step = 1 } = options

  const [value, setValue] = useState<number>(initial)
  const [alerts, setAlerts] = useState<AlertMessage[]>([])

  const pushAlert = useCallback((msg: Omit<AlertMessage, 'id'>) => {
    const id = crypto.randomUUID()
    const item: AlertMessage = { id, ...msg }
    setAlerts((prev) => [...prev, item])
    if (msg.timeout && msg.timeout > 0) {
      setTimeout(() => {
        setAlerts((prev) => prev.filter(a => a.id !== id))
      }, msg.timeout)
    }
  }, [])

  const increment = useCallback(() => {
    setValue((prev) => {
      const next = prev + step
      if (typeof max === 'number' && next > max) {
        pushAlert({ kind: 'warning', text: `No puede superar el máximo (${max}).`, timeout: 2500 })
        return prev
      }
      return next
    })
  }, [max, step, pushAlert])

  const decrement = useCallback(() => {
    setValue((prev) => {
      const next = prev - step
      if (next < min) {
        pushAlert({ kind: 'warning', text: `No puede ser menor que ${min}.`, timeout: 2500 })
        return prev
      }
      return next
    })
  }, [min, step, pushAlert])

  const reset = useCallback(() => {
    setValue(initial)
    pushAlert({ kind: 'info', text: 'Contador reiniciado.', timeout: 2000 })
  }, [initial, pushAlert])

  const setFromInput = useCallback((raw: string) => {
    const parsed = Number(raw)
    if (Number.isNaN(parsed)) {
      pushAlert({ kind: 'error', text: 'Ingrese un número válido.' })
      return
    }
    if (parsed < min) {
      pushAlert({ kind: 'warning', text: `El valor no puede ser menor que ${min}.` })
      return
    }
    if (typeof max === 'number' && parsed > max) {
      pushAlert({ kind: 'warning', text: `El valor no puede ser mayor que ${max}.` })
      return
    }
    setValue(parsed)
    pushAlert({ kind: 'success', text: 'Valor actualizado.', timeout: 1500 })
  }, [min, max, pushAlert])

  return useMemo(() => ({
    value, increment, decrement, reset, setFromInput, alerts, setAlerts
  }), [value, increment, decrement, reset, setFromInput, alerts])
}
