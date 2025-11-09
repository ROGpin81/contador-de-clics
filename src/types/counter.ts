export interface CounterState {
  value: number
  min?: number
  max?: number
}

export type AlertKind = 'info' | 'success' | 'warning' | 'error'

export interface AlertMessage {
  id: string
  kind: AlertKind
  text: string
  /** ms a mostrar antes de auto-cerrar; si no se define, se mantiene visible */
  timeout?: number
}
