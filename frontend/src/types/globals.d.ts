// src/types/globals.d.ts
// Declaraciones globales para que el código migrado del prototipo (que usa window.X)
// siga funcionando sin reescribir cada archivo.

import type { ComponentType, ReactNode, CSSProperties } from 'react'

declare global {
  // React global (cargado en runtime-globals.ts)
  // eslint-disable-next-line no-var
  var React: typeof import('react')

  interface Window {
    React: typeof import('react')
    Icon: ComponentType<{
      name: string
      size?: number
      strokeWidth?: number
      className?: string
      style?: CSSProperties
      color?: string
    }>
    useRouter: () => {
      path: string
      navigate: (to: string) => void
      role: 'superadmin' | 'admin' | 'worker' | null
      params: Record<string, string | undefined>
    }
    NAV: Record<string, Array<{ section: string; items: Array<{ path: string; label: string; icon: string; badge?: string }> }>>
    BREADCRUMB_MAP: Record<string, Array<[string, string?]>>
    ROLE_META: Record<string, { label: string; color: string; description: string }>

    // Componentes compartidos
    Sidebar: ComponentType<{ role: string }>
    Topbar: ComponentType<{ role: string }>
    Breadcrumbs: ComponentType<{ actions?: ReactNode }>
    PlaceholderPage: ComponentType<{ title?: string; sub?: string; icon?: string; sections?: unknown; note?: string }>

    // Helpers compartidos entre páginas
    initials: (name: string) => string
    KPI: ComponentType<{ label: string; value: string; delta?: string; trend?: string; foot?: string; icon?: string }>
    QuickActionCard: ComponentType<{ icon: string; title: string; sub: string; cta: string; onClick?: () => void }>
    Heatmap: ComponentType
    WeekChart: ComponentType
    ToggleRow: ComponentType<{ on?: boolean; label: string }>
    Field: ComponentType<{ label: string; value: string; mono?: boolean }>
    UserMenuItem: ComponentType<{
      icon: string
      label: string
      sub?: string
      badge?: string
      kbd?: string
      toggle?: boolean
      value?: boolean
      onValueChange?: (v: boolean) => void
      danger?: boolean
      onClick?: () => void
    }>
    NotificationsDrawer: ComponentType<{ onClose: () => void }>
    HelpDrawer: ComponentType<{ onClose: () => void }>
    ShortcutsModal: ComponentType<{ onClose: () => void }>
    LanguageModal: ComponentType<{ onClose: () => void; current: string; onSelect: (v: string) => void }>

    // Páginas (cada una se expone como window.X)
    [key: string]: unknown
  }
}

export {}
