// src/lib/nav.tsx — Configuración de navegación por rol + registro de breadcrumbs

export type NavItem = {
  path: string
  label: string
  icon: string
  badge?: string
}

export type NavSection = {
  section: string
  items: NavItem[]
}

export const NAV: Record<'superadmin' | 'admin' | 'worker', NavSection[]> = {
  superadmin: [
    {
      section: 'Plataforma',
      items: [
        { path: '/superadmin/dashboard', label: 'Dashboard', icon: 'layout-dashboard' },
        { path: '/superadmin/tenants', label: 'Empresas', icon: 'building-2', badge: '12' },
        { path: '/superadmin/metrics', label: 'Métricas', icon: 'bar-chart-3' },
        { path: '/superadmin/system', label: 'Sistema', icon: 'server-cog' },
      ],
    },
    {
      section: 'Configuración',
      items: [{ path: '/superadmin/settings', label: 'Ajustes', icon: 'settings' }],
    },
  ],
  admin: [
    {
      section: 'General',
      items: [
        { path: '/admin/dashboard', label: 'Dashboard', icon: 'layout-dashboard' },
        { path: '/admin/whatsapp', label: 'WhatsApp', icon: 'qr-code' },
      ],
    },
    {
      section: 'Bot',
      items: [
        { path: '/admin/bot-config', label: 'Configuración', icon: 'bot' },
        { path: '/admin/knowledge', label: 'Conocimiento', icon: 'book-open' },
        { path: '/admin/flows', label: 'Flujos', icon: 'git-branch' },
      ],
    },
    {
      section: 'Operación',
      items: [
        { path: '/admin/conversations', label: 'Conversaciones', icon: 'messages-square', badge: '23' },
        { path: '/admin/contacts', label: 'Contactos', icon: 'contact' },
        { path: '/admin/segments', label: 'Segmentos', icon: 'users' },
        { path: '/admin/campaigns', label: 'Campañas', icon: 'megaphone' },
        { path: '/admin/scheduled', label: 'Programados', icon: 'calendar-clock' },
      ],
    },
    {
      section: 'Administración',
      items: [
        { path: '/admin/users', label: 'Usuarios', icon: 'user-cog' },
        { path: '/admin/analytics', label: 'Analíticas', icon: 'line-chart' },
        { path: '/admin/audit-log', label: 'Auditoría', icon: 'scroll-text' },
        { path: '/admin/settings', label: 'Ajustes', icon: 'settings' },
      ],
    },
  ],
  worker: [
    {
      section: 'Trabajo',
      items: [
        { path: '/worker/inbox', label: 'Bandeja', icon: 'inbox', badge: '7' },
        { path: '/worker/bot-control', label: 'Control bot', icon: 'power' },
        { path: '/worker/flows', label: 'Flujos', icon: 'git-branch' },
        { path: '/worker/contacts', label: 'Contactos', icon: 'contact' },
      ],
    },
    {
      section: 'Personal',
      items: [
        { path: '/worker/my-stats', label: 'Mis stats', icon: 'activity' },
        { path: '/worker/profile', label: 'Perfil', icon: 'circle-user' },
      ],
    },
  ],
}

export type Crumb = [label: string, href?: string]

export const BREADCRUMB_MAP: Record<string, Crumb[]> = {
  '/superadmin/dashboard': [['Superadmin'], ['Dashboard']],
  '/superadmin/tenants': [['Superadmin'], ['Empresas']],
  '/superadmin/tenants/new': [['Superadmin'], ['Empresas', '/superadmin/tenants'], ['Nueva empresa']],
  '/superadmin/tenants/1': [['Superadmin'], ['Empresas', '/superadmin/tenants'], ['Bodegas Don Carlos']],
  '/superadmin/metrics': [['Superadmin'], ['Métricas']],
  '/superadmin/system': [['Superadmin'], ['Sistema']],
  '/superadmin/settings': [['Superadmin'], ['Ajustes']],
  '/admin/dashboard': [['Bodegas Don Carlos'], ['Dashboard']],
  '/admin/whatsapp': [['Bodegas Don Carlos'], ['WhatsApp']],
  '/admin/bot-config': [['Bodegas Don Carlos'], ['Bot', '/admin/bot-config'], ['Configuración']],
  '/admin/knowledge': [['Bodegas Don Carlos'], ['Bot', '/admin/bot-config'], ['Conocimiento']],
  '/admin/flows': [['Bodegas Don Carlos'], ['Bot', '/admin/bot-config'], ['Flujos']],
  '/admin/flows/1/edit': [['Bodegas Don Carlos'], ['Flujos', '/admin/flows'], ['Bienvenida v3']],
  '/admin/conversations': [['Bodegas Don Carlos'], ['Operación'], ['Conversaciones']],
  '/admin/contacts': [['Bodegas Don Carlos'], ['Operación'], ['Contactos']],
  '/admin/segments': [['Bodegas Don Carlos'], ['Operación'], ['Segmentos']],
  '/admin/campaigns': [['Bodegas Don Carlos'], ['Operación'], ['Campañas']],
  '/admin/campaigns/new': [['Bodegas Don Carlos'], ['Campañas', '/admin/campaigns'], ['Nueva campaña']],
  '/admin/campaigns/1': [['Bodegas Don Carlos'], ['Campañas', '/admin/campaigns'], ['Promo Día del Padre']],
  '/admin/scheduled': [['Bodegas Don Carlos'], ['Operación'], ['Programados']],
  '/admin/users': [['Bodegas Don Carlos'], ['Administración'], ['Usuarios']],
  '/admin/analytics': [['Bodegas Don Carlos'], ['Administración'], ['Analíticas']],
  '/admin/audit-log': [['Bodegas Don Carlos'], ['Administración'], ['Auditoría']],
  '/admin/settings': [['Bodegas Don Carlos'], ['Administración'], ['Ajustes']],
  '/worker/inbox': [['Bodegas Don Carlos'], ['Bandeja']],
  '/worker/bot-control': [['Bodegas Don Carlos'], ['Control del bot']],
  '/worker/flows': [['Bodegas Don Carlos'], ['Flujos']],
  '/worker/contacts': [['Bodegas Don Carlos'], ['Contactos']],
  '/worker/my-stats': [['Bodegas Don Carlos'], ['Mis estadísticas']],
  '/worker/profile': [['Bodegas Don Carlos'], ['Perfil']],
}

export const ROLE_META: Record<'superadmin' | 'admin' | 'worker', { label: string; color: string; description: string }> = {
  superadmin: { label: 'Modo Superadmin', color: 'super', description: 'Operando sobre la plataforma' },
  admin: { label: 'Administrador', color: 'admin', description: 'Bodegas Don Carlos S.A.C.' },
  worker: { label: 'Trabajador', color: 'worker', description: 'Agente de atención' },
}
