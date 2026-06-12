// src/runtime-globals.ts
// Expone los wrappers compatibles (Icon, useRouter, NAV, etc.) como globales en window
// para que el código migrado del prototipo siga funcionando sin reescribir cada archivo.
// IMPORTANTE: este archivo debe importarse antes que cualquier otro código del prototipo
// (lo hace main.tsx en orden).

import * as React from 'react'
import { Icon } from '@/lib/icons'
import { useRouter } from '@/lib/router'
import { NAV, BREADCRUMB_MAP, ROLE_META } from '@/lib/nav'

// React global — el código migrado usa React.useState, React.Fragment, etc.
;(window as unknown as { React: typeof React }).React = React
;(globalThis as unknown as { React: typeof React }).React = React

// Wrappers
;(window as unknown as { Icon: typeof Icon }).Icon = Icon
;(window as unknown as { useRouter: typeof useRouter }).useRouter = useRouter

// Datos de navegación
;(window as unknown as { NAV: typeof NAV }).NAV = NAV
;(window as unknown as { BREADCRUMB_MAP: typeof BREADCRUMB_MAP }).BREADCRUMB_MAP = BREADCRUMB_MAP
;(window as unknown as { ROLE_META: typeof ROLE_META }).ROLE_META = ROLE_META

// Componentes compartidos (Sidebar, Topbar, Breadcrumbs, etc.)
// y helpers que el prototipo usa entre archivos (KPI, initials, Heatmap, etc.)
// Estos imports tienen efectos secundarios al ejecutarse: los archivos hacen
// export { X } y aquí los re-asignamos a globalThis para emular el window global del prototipo.
import { Sidebar } from '@/components/Sidebar'
import { Topbar } from '@/components/Topbar'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import {
  NotificationsDrawer,
  HelpDrawer,
  ShortcutsModal,
  LanguageModal,
} from '@/components/UserMenuModals'
import { PlaceholderPage } from '@/pages/PlaceholderPage'
import { KPI, QuickActionCard, Heatmap, initials } from '@/pages/admin/Dashboard'
import { Field } from '@/pages/admin/Contacts'
import { ChatBubble } from '@/pages/admin/Conversations'
import { LineChart } from '@/pages/admin/Analytics'

const g = globalThis as unknown as Record<string, unknown>
g.Sidebar = Sidebar
g.Topbar = Topbar
g.Breadcrumbs = Breadcrumbs
g.NotificationsDrawer = NotificationsDrawer
g.HelpDrawer = HelpDrawer
g.ShortcutsModal = ShortcutsModal
g.LanguageModal = LanguageModal
g.PlaceholderPage = PlaceholderPage
g.KPI = KPI
g.QuickActionCard = QuickActionCard
g.Heatmap = Heatmap
g.initials = initials
g.Field = Field
g.ChatBubble = ChatBubble
g.LineChart = LineChart
