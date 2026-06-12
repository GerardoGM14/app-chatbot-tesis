// src/hooks/useMockStore.ts
// Hook genérico que sincroniza un valor con localStorage vía mocks/storage.
// Funciona como useState pero persiste y notifica a todos los consumers del mismo key.

import { useCallback, useSyncExternalStore } from 'react'
import { getItem, setItem, subscribe } from '@/mocks/storage'

export function useMockStore<T>(key: string, defaultValue: T) {
  const value = useSyncExternalStore<T>(
    (cb) => subscribe(key, cb),
    () => getItem<T>(key, defaultValue),
    () => defaultValue,
  )

  const setValue = useCallback(
    (next: T | ((prev: T) => T)) => {
      const current = getItem<T>(key, defaultValue)
      const resolved = typeof next === 'function' ? (next as (p: T) => T)(current) : next
      setItem(key, resolved)
    },
    [key, defaultValue],
  )

  return [value, setValue] as const
}
