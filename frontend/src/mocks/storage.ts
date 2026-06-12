// src/mocks/storage.ts
// Wrapper sobre localStorage con JSON, versionado de schema, y notificación de cambios.
// Permite a hooks suscribirse a un key y re-renderizar cuando cambia.

const PREFIX = 'quipu.mock.'
const SCHEMA_VERSION = 1
const SCHEMA_KEY = PREFIX + '__schema_version'

type Listener = () => void
const listeners = new Map<string, Set<Listener>>()

function fullKey(key: string): string {
  return PREFIX + key
}

function notifyAll(key: string) {
  const set = listeners.get(key)
  if (set) set.forEach((cb) => cb())
}

export function getItem<T>(key: string, defaultValue: T): T {
  try {
    const raw = localStorage.getItem(fullKey(key))
    if (raw === null) return defaultValue
    return JSON.parse(raw) as T
  } catch {
    return defaultValue
  }
}

export function setItem<T>(key: string, value: T): void {
  try {
    localStorage.setItem(fullKey(key), JSON.stringify(value))
    notifyAll(key)
  } catch {
    /* localStorage full o privado */
  }
}

export function removeItem(key: string): void {
  try {
    localStorage.removeItem(fullKey(key))
    notifyAll(key)
  } catch {
    /* ignore */
  }
}

export function subscribe(key: string, callback: Listener): () => void {
  if (!listeners.has(key)) listeners.set(key, new Set())
  listeners.get(key)!.add(callback)
  return () => {
    const set = listeners.get(key)
    if (set) {
      set.delete(callback)
      if (set.size === 0) listeners.delete(key)
    }
  }
}

export function resetAll(): void {
  try {
    const toRemove: string[] = []
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i)
      if (k && k.startsWith(PREFIX)) toRemove.push(k)
    }
    toRemove.forEach((k) => localStorage.removeItem(k))
    listeners.forEach((set, key) => set.forEach(() => notifyAll(key)))
  } catch {
    /* ignore */
  }
}

export function getSchemaVersion(): number {
  return getItem<number>('__schema_version', 0)
}

export function setSchemaVersion(v: number): void {
  setItem('__schema_version', v)
}

export const CURRENT_SCHEMA_VERSION = SCHEMA_VERSION

// Re-emitir eventos cross-tab (si abren la app en 2 pestañas)
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (!e.key || !e.key.startsWith(PREFIX)) return
    const shortKey = e.key.slice(PREFIX.length)
    notifyAll(shortKey)
  })
}

// Helper: tipo de "ID" para registros mock
export type ID = string

export function uuid(): ID {
  return 'm_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36)
}
