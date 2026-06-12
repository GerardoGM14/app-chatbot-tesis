import { BrowserRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import { Toaster } from 'sonner'
import { RouterCompatProvider, useRouter } from '@/lib/router'
import { SidebarProvider, useSidebar } from '@/lib/sidebar-context'
import { Icon } from '@/lib/icons'
import { useState, type ReactNode } from 'react'

import { Sidebar } from '@/components/Sidebar'
import { Topbar } from '@/components/Topbar'
import { Login } from '@/pages/Login'

// Admin
import { AdminDashboard } from '@/pages/admin/Dashboard'
import { AdminWhatsApp } from '@/pages/admin/WhatsApp'
import { AdminBotConfig } from '@/pages/admin/BotConfig'
import { AdminKnowledge } from '@/pages/admin/Knowledge'
import { AdminFlows } from '@/pages/admin/Flows'
import { AdminFlowEditor } from '@/pages/admin/FlowEditor'
import { AdminConversations } from '@/pages/admin/Conversations'
import { AdminContacts } from '@/pages/admin/Contacts'
import { AdminSegments } from '@/pages/admin/Segments'
import { AdminCampaigns } from '@/pages/admin/Campaigns'
import { AdminCampaignNew } from '@/pages/admin/CampaignNew'
import { AdminCampaignDetail } from '@/pages/admin/CampaignDetail'
import { AdminScheduled } from '@/pages/admin/Scheduled'
import { AdminUsers } from '@/pages/admin/Users'
import { AdminAnalytics } from '@/pages/admin/Analytics'
import { AdminAuditLog } from '@/pages/admin/AuditLog'
import { AdminSettings } from '@/pages/admin/Settings'

// Worker
import { WorkerInbox } from '@/pages/worker/Inbox'
import { WorkerBotControl } from '@/pages/worker/BotControl'
import { WorkerFlows, WorkerContacts, WorkerStats, WorkerProfile } from '@/pages/worker/WorkerExtras'

// Superadmin
import { SuperDashboard } from '@/pages/superadmin/Dashboard'
import { SuperTenants, SuperTenantNew } from '@/pages/superadmin/Tenants'
import { SuperTenantDetail } from '@/pages/superadmin/TenantDetail'
import { SuperMetrics, SuperSystem, SuperSettings } from '@/pages/superadmin/SuperExtras'

function AppShell({ children, role }: { children: ReactNode; role: 'superadmin' | 'admin' | 'worker' }) {
  const { collapsed } = useSidebar()
  const location = useLocation()
  return (
    <div className={'app-shell' + (collapsed ? ' app-shell--collapsed' : '')}>
      <Sidebar role={role} />
      <Topbar role={role} />
      <main className="app-shell__main">
        <div key={location.pathname} className="route-transition">
          {children}
        </div>
      </main>
    </div>
  )
}

function NotFound({
  code = '404',
  title = 'Página no encontrada',
  description = 'Esta ruta no existe o fue movida.',
}: {
  code?: string
  title?: string
  description?: string
}) {
  const { navigate } = useRouter()
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        padding: 32,
        background: 'var(--bg-app)',
      }}
    >
      <div className="card" style={{ padding: 48, maxWidth: 460, textAlign: 'center' }}>
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            color: 'var(--brand)',
            lineHeight: 1,
            letterSpacing: '-0.04em',
            fontFamily: 'var(--font-mono)',
          }}
        >
          {code}
        </div>
        <div style={{ fontSize: 18, fontWeight: 600, marginTop: 8 }}>{title}</div>
        <div className="t-sm t-muted" style={{ marginTop: 6, marginBottom: 20 }}>
          {description}
        </div>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
          <button className="btn btn--secondary" onClick={() => history.back()}>
            <Icon name="arrow-left" size={14} /> Volver
          </button>
          <button className="btn btn--primary" onClick={() => navigate('/login')}>
            <Icon name="home" size={14} /> Ir al inicio
          </button>
        </div>
      </div>
    </div>
  )
}

function ForgotPassword() {
  const navigate = useNavigate()
  const [sent, setSent] = useState(false)
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        padding: 32,
        background: 'var(--bg-app)',
      }}
    >
      <div className="card" style={{ padding: 36, maxWidth: 420, width: '100%' }}>
        <div
          className="sb__brand-mark"
          style={{ width: 36, height: 36, marginBottom: 18, borderRadius: 9 }}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 4 L8 12 L4 20" />
            <path d="M12 4 L16 12 L12 20" />
            <path d="M20 4 L20 20" />
          </svg>
        </div>
        {!sent ? (
          <>
            <div className="t-h2" style={{ marginBottom: 6 }}>
              Recuperar acceso
            </div>
            <p className="t-sm t-muted" style={{ marginBottom: 18 }}>
              Te enviaremos un enlace a tu correo para restablecer tu contraseña.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                setSent(true)
              }}
              style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
            >
              <div className="field">
                <label className="field__label">Correo electrónico</label>
                <input
                  className="input input--lg"
                  type="email"
                  placeholder="tucorreo@empresa.com"
                  required
                />
              </div>
              <button type="submit" className="btn btn--primary btn--lg btn--block">
                Enviar enlace <Icon name="send" size={14} />
              </button>
              <button
                type="button"
                className="btn btn--ghost btn--block"
                onClick={() => navigate('/login')}
              >
                <Icon name="arrow-left" size={13} /> Volver al login
              </button>
            </form>
          </>
        ) : (
          <>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: '50%',
                background: 'var(--success-soft)',
                color: 'var(--success)',
                display: 'grid',
                placeItems: 'center',
                marginBottom: 16,
              }}
            >
              <Icon name="mail-check" size={24} />
            </div>
            <div className="t-h2" style={{ marginBottom: 6 }}>
              Revisa tu correo
            </div>
            <p className="t-sm t-muted" style={{ marginBottom: 18 }}>
              Si la dirección existe en nuestra base de datos, te llegará un enlace en los próximos
              minutos.
            </p>
            <button className="btn btn--secondary btn--block" onClick={() => navigate('/login')}>
              Volver al login
            </button>
          </>
        )}
      </div>
    </div>
  )
}

function AdminShell({ children }: { children: ReactNode }) {
  return <AppShell role="admin">{children}</AppShell>
}
function WorkerShell({ children }: { children: ReactNode }) {
  return <AppShell role="worker">{children}</AppShell>
}
function SuperShell({ children }: { children: ReactNode }) {
  return <AppShell role="superadmin">{children}</AppShell>
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ForgotPassword />} />
      <Route path="/403" element={<NotFound code="403" title="Acceso denegado" description="No tienes permisos para ver esta página." />} />

      {/* Admin */}
      <Route path="/admin/dashboard" element={<AdminShell><AdminDashboard /></AdminShell>} />
      <Route path="/admin/whatsapp" element={<AdminShell><AdminWhatsApp /></AdminShell>} />
      <Route path="/admin/bot-config" element={<AdminShell><AdminBotConfig /></AdminShell>} />
      <Route path="/admin/knowledge" element={<AdminShell><AdminKnowledge /></AdminShell>} />
      <Route path="/admin/flows" element={<AdminShell><AdminFlows /></AdminShell>} />
      <Route path="/admin/flows/:id/edit" element={<AdminShell><AdminFlowEditor /></AdminShell>} />
      <Route path="/admin/conversations" element={<AdminShell><AdminConversations /></AdminShell>} />
      <Route path="/admin/contacts" element={<AdminShell><AdminContacts /></AdminShell>} />
      <Route path="/admin/segments" element={<AdminShell><AdminSegments /></AdminShell>} />
      <Route path="/admin/campaigns" element={<AdminShell><AdminCampaigns /></AdminShell>} />
      <Route path="/admin/campaigns/new" element={<AdminShell><AdminCampaignNew /></AdminShell>} />
      <Route path="/admin/campaigns/:id" element={<AdminShell><AdminCampaignDetail /></AdminShell>} />
      <Route path="/admin/scheduled" element={<AdminShell><AdminScheduled /></AdminShell>} />
      <Route path="/admin/users" element={<AdminShell><AdminUsers /></AdminShell>} />
      <Route path="/admin/analytics" element={<AdminShell><AdminAnalytics /></AdminShell>} />
      <Route path="/admin/audit-log" element={<AdminShell><AdminAuditLog /></AdminShell>} />
      <Route path="/admin/settings" element={<AdminShell><AdminSettings /></AdminShell>} />

      {/* Worker */}
      <Route path="/worker/inbox" element={<WorkerShell><WorkerInbox /></WorkerShell>} />
      <Route path="/worker/bot-control" element={<WorkerShell><WorkerBotControl /></WorkerShell>} />
      <Route path="/worker/flows" element={<WorkerShell><WorkerFlows /></WorkerShell>} />
      <Route path="/worker/contacts" element={<WorkerShell><WorkerContacts /></WorkerShell>} />
      <Route path="/worker/my-stats" element={<WorkerShell><WorkerStats /></WorkerShell>} />
      <Route path="/worker/profile" element={<WorkerShell><WorkerProfile /></WorkerShell>} />

      {/* Superadmin */}
      <Route path="/superadmin/dashboard" element={<SuperShell><SuperDashboard /></SuperShell>} />
      <Route path="/superadmin/tenants" element={<SuperShell><SuperTenants /></SuperShell>} />
      <Route path="/superadmin/tenants/new" element={<SuperShell><SuperTenantNew /></SuperShell>} />
      <Route path="/superadmin/tenants/:id" element={<SuperShell><SuperTenantDetail /></SuperShell>} />
      <Route path="/superadmin/metrics" element={<SuperShell><SuperMetrics /></SuperShell>} />
      <Route path="/superadmin/system" element={<SuperShell><SuperSystem /></SuperShell>} />
      <Route path="/superadmin/settings" element={<SuperShell><SuperSettings /></SuperShell>} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

function App() {
  return (
    <BrowserRouter>
      <RouterCompatProvider>
        <SidebarProvider>
          <AppRoutes />
          <Toaster
            position="bottom-right"
            theme="light"
            richColors
            closeButton
            toastOptions={{
              style: { fontFamily: 'var(--font-sans)' },
            }}
          />
        </SidebarProvider>
      </RouterCompatProvider>
    </BrowserRouter>
  )
}

export default App
