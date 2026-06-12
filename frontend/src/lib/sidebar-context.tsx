// src/lib/sidebar-context.tsx
// Estado global del sidebar: colapsado/expandido, persistido en localStorage.

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

type SidebarCtxValue = {
  collapsed: boolean
  toggle: () => void
  setCollapsed: (v: boolean) => void
}

const SidebarCtx = createContext<SidebarCtxValue>({
  collapsed: false,
  toggle: () => {},
  setCollapsed: () => {},
})

const STORAGE_KEY = 'quipu.sidebar.collapsed'

export function SidebarProvider({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsedState] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === '1'
    } catch {
      return false
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, collapsed ? '1' : '0')
    } catch {
      /* ignore */
    }
  }, [collapsed])

  const value: SidebarCtxValue = {
    collapsed,
    toggle: () => setCollapsedState((v) => !v),
    setCollapsed: setCollapsedState,
  }

  return <SidebarCtx.Provider value={value}>{children}</SidebarCtx.Provider>
}

export function useSidebar() {
  return useContext(SidebarCtx)
}
