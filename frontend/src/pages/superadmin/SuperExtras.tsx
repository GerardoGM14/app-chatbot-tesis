// @ts-nocheck
import React from 'react'
import { Icon } from '@/lib/icons'
import { useRouter } from '@/lib/router'


const SuperMetrics = () => {
  return (
    <div className="page">
      <Breadcrumbs actions={
        <>
          <button className="btn btn--secondary btn--sm"><Icon name="calendar" size={13} /> Últimos 30 días</button>
          <button className="btn btn--secondary btn--sm"><Icon name="download" size={13} /> Exportar</button>
        </>
      } />
      <div className="page__body">
        <div className="page__head">
          <div>
            <div className="ttl">Métricas de la plataforma</div>
            <div className="sub">Salud operativa cross-tenant · datos agregados anonimizados</div>
          </div>
        </div>

        <div className="grid grid--4">
          <KPI label="Mensajes/día (promedio)" icon="send" value="38,421" delta="+18%" trend="up" foot="último mes" />
          <KPI label="Latencia bot (p95)" icon="timer" value="1,842ms" delta="-12%" trend="up" foot="objetivo: <2s" />
          <KPI label="Tasa de entrega" icon="check-circle-2" value="99.3%" delta="+0.2pp" trend="up" foot="objetivo: 99%" />
          <KPI label="Tokens Gemini/día" icon="sparkles" value="47.2M" delta="+22%" trend="flat" foot="costo: $4,182" />
        </div>

        <div className="card">
          <div className="card__head">
            <div>
              <div className="card__title">Volumen global de mensajes</div>
              <div className="card__sub">Todos los tenants · últimos 30 días</div>
            </div>
          </div>
          <div className="card__body" style={{ height: 280 }}>
            <LineChart />
          </div>
        </div>

        <div className="grid grid--2">
          <div className="card">
            <div className="card__head"><div className="card__title">Top 10 tenants por mensajes</div></div>
            <div className="card__body" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {[
                { n: "Bodegas Don Carlos", v: 18432, c: "#FF6B1A" },
                { n: "Veterinaria Mascotas", v: 14211, c: "#10B981" },
                { n: "Inmobiliaria Sur", v: 12087, c: "#3B82F6" },
                { n: "Pollería Don Pepe", v: 9876, c: "#EF4444" },
                { n: "Distribuidora Andina", v: 7521, c: "#F97316" },
                { n: "Boutique Ana Pérez", v: 7654, c: "#EC4899" },
                { n: "AutoServicio Lima", v: 6541, c: "#8B5CF6" },
                { n: "Estudio Jurídico Vega", v: 4321, c: "#06B6D4" },
                { n: "Floristería Pacha", v: 3982, c: "#84CC16" },
                { n: "Gym Power Lima", v: 3411, c: "#F59E0B" },
              ].map((r, i) => (
                <div key={r.n} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span className="t-mono" style={{ fontSize: 11, color: "var(--fg-muted)", width: 16 }}>{i + 1}</span>
                  <div style={{ width: 22, height: 22, borderRadius: 5, background: r.c, color: "white", display: "grid", placeItems: "center", fontSize: 9, fontWeight: 700 }}>{r.n.split(" ").slice(0, 2).map(w => w[0]).join("")}</div>
                  <div style={{ flex: 1, fontSize: 12.5 }}>{r.n}</div>
                  <div style={{ width: 100, height: 4, background: "var(--bg-surface-2)", borderRadius: 999 }}>
                    <div style={{ width: (r.v / 18432 * 100) + "%", height: "100%", background: r.c, borderRadius: 999 }}></div>
                  </div>
                  <div className="t-mono t-sm" style={{ width: 60, textAlign: "right" }}>{r.v.toLocaleString("es-PE")}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="card__head"><div className="card__title">Distribución por plan</div></div>
            <div className="card__body">
              <div style={{ display: "flex", height: 28, borderRadius: 6, overflow: "hidden", marginBottom: 16 }}>
                <div style={{ width: "69%", background: "var(--fg-tertiary)", color: "white", fontSize: 11, padding: "5px 10px", fontWeight: 500 }}>Inicial · 69%</div>
                <div style={{ width: "31%", background: "var(--info)", color: "white", fontSize: 11, padding: "5px 10px", fontWeight: 500 }}>Profesional · 31%</div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  { plan: "Inicial", n: 88, msgs: "498K", revenue: "S/ 4,312", color: "var(--fg-tertiary)" },
                  { plan: "Profesional", n: 39, msgs: "892K", revenue: "S/ 5,811", color: "var(--info)" },
                  { plan: "Profesional", n: 12, msgs: "276K", revenue: "S/ 14,988", color: "var(--brand)" },
                ].map(p => (
                  <div key={p.plan} style={{ display: "flex", alignItems: "center", gap: 10, padding: 12, border: "1px solid var(--border)", borderRadius: 8 }}>
                    <span style={{ width: 10, height: 10, borderRadius: "50%", background: p.color }}></span>
                    <div style={{ flex: 1, fontSize: 13, fontWeight: 500 }}>{p.plan}</div>
                    <div className="t-sm t-mono t-muted">{p.n} tenants</div>
                    <div className="t-sm t-mono t-muted">{p.msgs}</div>
                    <div className="t-sm t-mono" style={{ fontWeight: 600 }}>{p.revenue}</div>
                  </div>
                ))}
                <div style={{ padding: 12, background: "var(--brand-soft)", borderRadius: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: "var(--brand-active)" }}>MRR total</span>
                  <span style={{ fontSize: 18, fontWeight: 700, color: "var(--brand-active)", fontFamily: "var(--font-mono)" }}>S/ 10,123</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Cost panel */}
        <div className="card">
          <div className="card__head">
            <div>
              <div className="card__title">Costos de infraestructura por tenant</div>
              <div className="card__sub">Estimado · incluye GKE pods, BD, storage, Gemini, WhatsApp</div>
            </div>
          </div>
          <table className="tbl">
            <thead><tr><th>Tenant</th><th>Pods</th><th>BD</th><th>Storage</th><th>Tokens IA</th><th>Total mes</th><th>Margen</th></tr></thead>
            <tbody>
              {[
                { n: "Bodegas Don Carlos", c: "#FF6B1A", pods: "$24", db: "$8", st: "$2", ai: "$42", total: 76, plan: 299 },
                { n: "Veterinaria Mascotas", c: "#10B981", pods: "$22", db: "$7", st: "$1", ai: "$38", total: 68, plan: 299 },
                { n: "Inmobiliaria Sur", c: "#3B82F6", pods: "$120", db: "$28", st: "$8", ai: "$184", total: 340, plan: 999 },
                { n: "Pollería Don Pepe", c: "#EF4444", pods: "$8", db: "$2", st: "$0.5", ai: "$12", total: 22.5, plan: 99 },
              ].map(r => {
                const margin = ((r.plan - r.total) / r.plan * 100).toFixed(0);
                return (
                  <tr key={r.n}>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ width: 24, height: 24, borderRadius: 5, background: r.c, color: "white", display: "grid", placeItems: "center", fontSize: 10, fontWeight: 700 }}>{r.n.split(" ").slice(0, 2).map(w => w[0]).join("")}</div>
                        <span style={{ fontSize: 13 }}>{r.n}</span>
                      </div>
                    </td>
                    <td className="t-sm t-mono">{r.pods}</td>
                    <td className="t-sm t-mono">{r.db}</td>
                    <td className="t-sm t-mono">{r.st}</td>
                    <td className="t-sm t-mono">{r.ai}</td>
                    <td className="t-sm t-mono" style={{ fontWeight: 600 }}>${r.total}</td>
                    <td>
                      <span className="badge" style={{ background: margin >= 60 ? "var(--success-soft)" : margin >= 30 ? "var(--warning-soft)" : "var(--danger-soft)", color: margin >= 60 ? "var(--success-fg)" : margin >= 30 ? "var(--warning-fg)" : "var(--danger-fg)", borderColor: "transparent" }}>{margin}%</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const SuperSystem = () => {
  const services = [
    { name: "API Gateway",   status: "ok",    metric: "12ms p50",   icon: "globe",    desc: "Cloudflare · 200K req/min" },
    { name: "PostgreSQL",    status: "ok",    metric: "4ms p50",    icon: "database", desc: "12 GB · 127 tenants" },
    { name: "Redis Cache",   status: "ok",    metric: "1.2ms p50",  icon: "zap",      desc: "Hit rate 98.4%" },
    { name: "Gemini API",    status: "warn",  metric: "1.8s p95",   icon: "sparkles", desc: "Latencia sobre objetivo" },
    { name: "WhatsApp/Baileys", status: "warn", metric: "97.6% uptime", icon: "message-circle", desc: "3 sesiones caídas" },
    { name: "GKE Pods",      status: "ok",    metric: "12/12 ready", icon: "server",   desc: "Auto-scaling activo" },
    { name: "GCS Storage",   status: "ok",    metric: "428 GB",     icon: "hard-drive", desc: "Crecimiento +12 GB/mes" },
    { name: "Queue Workers", status: "ok",    metric: "4 nodos",    icon: "list",     desc: "Cola: 142 tareas" },
  ];

  return (
    <div className="page">
      <Breadcrumbs actions={
        <button className="btn btn--secondary btn--sm"><Icon name="refresh-cw" size={13} /> Refrescar</button>
      } />
      <div className="page__body">
        <div className="page__head">
          <div>
            <div className="ttl">Salud del sistema</div>
            <div className="sub">Estado de servicios e infraestructura · ping cada 30 segundos</div>
          </div>
          <div className="actions">
            <span className="badge badge--success" style={{ padding: "4px 10px", fontSize: 12 }}><span className="dot pulse-dot"></span> Todos los servicios operativos</span>
          </div>
        </div>

        <div className="grid grid--4">
          {services.map(s => (
            <div key={s.name} className="card" style={{ padding: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <div style={{ width: 32, height: 32, borderRadius: 7, background: s.status === "ok" ? "var(--success-soft)" : s.status === "warn" ? "var(--warning-soft)" : "var(--danger-soft)", color: s.status === "ok" ? "var(--success)" : s.status === "warn" ? "var(--warning-fg)" : "var(--danger)", display: "grid", placeItems: "center" }}>
                  <Icon name={s.icon} size={15} />
                </div>
                <div style={{ flex: 1, fontSize: 13, fontWeight: 600 }}>{s.name}</div>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: s.status === "ok" ? "var(--success)" : s.status === "warn" ? "var(--warning)" : "var(--danger)" }}></span>
              </div>
              <div style={{ fontSize: 16, fontWeight: 600, fontFamily: "var(--font-mono)", letterSpacing: "-0.01em" }}>{s.metric}</div>
              <div className="t-xs t-muted" style={{ marginTop: 4 }}>{s.desc}</div>
            </div>
          ))}
        </div>

        <div className="grid grid--2">
          <div className="card">
            <div className="card__head"><div className="card__title">Cola de mensajes</div></div>
            <div className="card__body">
              <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: 14 }}>
                <div style={{ fontSize: 32, fontWeight: 600, fontFamily: "var(--font-mono)", letterSpacing: "-0.02em" }}>142</div>
                <div className="t-sm t-muted">tareas pendientes</div>
                <div style={{ marginLeft: "auto", display: "flex", gap: 14, fontSize: 12 }}>
                  <span><Icon name="zap" size={11} style={{ color: "var(--brand)" }} /> Procesando: <strong className="t-mono">38</strong></span>
                  <span><Icon name="alert-circle" size={11} style={{ color: "var(--warning)" }} /> Fallidas: <strong className="t-mono">4</strong></span>
                </div>
              </div>
              <div style={{ height: 100 }}>
                <LineChart />
              </div>
            </div>
          </div>

          <div className="card" style={{ padding: 0, background: "#0F0F11", border: "none" }}>
            <div style={{ padding: "12px 16px", borderBottom: "1px solid #27272A", display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "white" }}>Logs en vivo · errores</div>
              <span style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 4, color: "#A1A1AA", fontSize: 11 }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--success)" }} className="pulse-dot"></span> Tail activo
              </span>
            </div>
            <div style={{ padding: 14, fontFamily: "var(--font-mono)", fontSize: 11, color: "#D4D4D8", maxHeight: 240, overflowY: "auto" }}>
              {[
                { ts: "14:23:18", lvl: "err",  msg: "baileys.disconnect · tenant=42 · code=515" },
                { ts: "14:23:02", lvl: "warn", msg: "gemini.latency · tenant=12 · 3120ms · over_p95" },
                { ts: "14:22:48", lvl: "err",  msg: "webhook.failed · tenant=87 · 504" },
                { ts: "14:22:12", lvl: "warn", msg: "rate_limit.approaching · tenant=3 · 89/100" },
                { ts: "14:21:54", lvl: "err",  msg: "auth.failed · ip=186.121.55.7 · suspicious" },
                { ts: "14:21:33", lvl: "warn", msg: "db.slow_query · 1.4s · tenant=12 · SELECT contacts..." },
              ].map((l, i) => (
                <div key={i} style={{ display: "flex", gap: 12, padding: "3px 0" }}>
                  <span style={{ color: "#71717A" }}>{l.ts}</span>
                  <span style={{ color: l.lvl === "err" ? "#F87171" : "#FBBF24", minWidth: 34 }}>{l.lvl}</span>
                  <span>{l.msg}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const SuperSettings = () => {
  const [tab, setTab] = React.useState("plans");
  return (
    <div className="page">
      <Breadcrumbs actions={
        <button className="btn btn--primary btn--sm"><Icon name="check" size={13} /> Guardar cambios</button>
      } />
      <div className="page__body">
        <div className="page__head">
          <div>
            <div className="ttl">Configuración global</div>
            <div className="sub">Configuración que afecta a TODA la plataforma · todos los tenants</div>
          </div>
        </div>

        <div className="grid" style={{ gridTemplateColumns: "220px 1fr", gap: 24 }}>
          <nav style={{ display: "flex", flexDirection: "column", gap: 1 }}>
            {[
              { id: "plans", label: "Planes y límites", icon: "package" },
              { id: "emails", label: "Plantillas email", icon: "mail" },
              { id: "api", label: "API keys globales", icon: "key" },
              { id: "branding", label: "Branding", icon: "palette" },
              { id: "compliance", label: "Cumplimiento", icon: "shield-check" },
              { id: "features", label: "Feature flags", icon: "flag" },
            ].map(s => (
              <button key={s.id} onClick={() => setTab(s.id)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", borderRadius: 6, textAlign: "left", fontSize: 13, background: tab === s.id ? "var(--brand-soft)" : "transparent", color: tab === s.id ? "var(--brand-active)" : "var(--fg-secondary)", fontWeight: tab === s.id ? 500 : 400 }}>
                <Icon name={s.icon} size={14} /> {s.label}
              </button>
            ))}
          </nav>

          <div style={{ display: "flex", flexDirection: "column", gap: 16, minWidth: 0 }}>
            {tab === "plans" && (
              <>
                <div className="card">
                  <div className="card__head"><div className="card__title">Planes disponibles</div></div>
                  <table className="tbl">
                    <thead><tr><th>Plan</th><th>Precio mensual</th><th>Mensajes</th><th>Storage RAG</th><th>Usuarios</th><th>Tenants activos</th></tr></thead>
                    <tbody>
                      <tr><td><span className="badge badge--neutral">Inicial</span></td><td className="t-mono">S/ 49</td><td className="t-mono">10,000</td><td className="t-mono">200 MB</td><td className="t-mono">3</td><td className="t-mono">88</td></tr>
                      <tr><td><span className="badge badge--info">Profesional</span></td><td className="t-mono">S/ 149</td><td className="t-mono">50,000</td><td className="t-mono">1 GB</td><td className="t-mono">15</td><td className="t-mono">39</td></tr>
                    </tbody>
                  </table>
                </div>
                <button className="btn btn--secondary"><Icon name="plus" size={13} /> Crear plan custom</button>
              </>
            )}

            {tab === "emails" && (
              <div className="card">
                <div className="card__head"><div className="card__title">Plantillas de email</div></div>
                <div className="card__body" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {[
                    { id: 1, name: "Invitación a usuario", subject: "{{empresa}} te invitó a Quipu", icon: "mail" },
                    { id: 2, name: "Bienvenida nuevo tenant", subject: "¡Bienvenido a Quipu, {{empresa}}!", icon: "sparkles" },
                    { id: 3, name: "Recuperación contraseña", subject: "Recupera tu acceso a Quipu", icon: "key" },
                    { id: 4, name: "Plan vencido", subject: "Tu plan está por vencer", icon: "alert-triangle" },
                    { id: 5, name: "Sesión WhatsApp caída", subject: "Acción requerida: reescanea el QR", icon: "qr-code" },
                  ].map(e => (
                    <div key={e.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: 12, border: "1px solid var(--border)", borderRadius: 8 }}>
                      <Icon name={e.icon} size={16} style={{ color: "var(--brand)" }} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 13, fontWeight: 500 }}>{e.name}</div>
                        <div className="t-xs t-mono t-muted">"{e.subject}"</div>
                      </div>
                      <button className="btn btn--ghost btn--sm"><Icon name="edit-3" size={13} /></button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === "api" && (
              <div className="card">
                <div className="card__head"><div className="card__title">Claves API globales</div></div>
                <div className="card__body" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <KeyRow label="Google Gemini API Key" key1="AIza...3kF9" rotated="hace 12 días" />
                  <KeyRow label="WhatsApp Cloud API" key1="EAAB...7nQ2" rotated="hace 1 mes" />
                  <KeyRow label="Stripe (billing)" key1="sk_live_...rJ8x" rotated="hace 3 meses" warn />
                  <KeyRow label="SendGrid (emails)" key1="SG.f9k...HQ7n" rotated="hace 2 semanas" />
                </div>
              </div>
            )}

            {tab === "branding" && (
              <div className="card">
                <div className="card__head"><div className="card__title">Branding de la plataforma</div></div>
                <div className="card__body" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <Field label="Nombre del producto" value="Quipu" />
                  <Field label="Color primario" value="#FF6B1A" mono />
                  <Field label="Email remitente" value="hola@quipu.io" mono />
                  <Field label="URL pública" value="https://app.quipu.io" mono />
                </div>
              </div>
            )}

            {tab === "compliance" && (
              <div className="card">
                <div className="card__head"><div className="card__title">Cumplimiento OWASP / ISO</div></div>
                <div className="card__body" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <SecurityRow on label="OWASP ASVS Level 2 (obligatorio)" desc="Auditoría continua de seguridad de aplicación" disabled />
                  <SecurityRow on label="ISO/IEC 27001" desc="Gestión de seguridad de la información" />
                  <SecurityRow on label="Logs inmutables 90 días" desc="Retención mínima OWASP V8" />
                  <SecurityRow on label="Backup diario automatizado" desc="Snapshot de BD + storage" />
                  <SecurityRow label="ISO 25010 (calidad software)" desc="Reportes mensuales para ISTQB" />
                </div>
              </div>
            )}

            {tab === "features" && (
              <div className="card">
                <div className="card__head"><div className="card__title">Feature flags</div></div>
                <div className="card__body" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <SecurityRow on label="Beta: editor de flujos v2" desc="Drag&drop mejorado · 12 tenants opt-in" />
                  <SecurityRow on label="Voz: transcripción de audios" desc="Whisper API · solo plan Profesional · S/ 149+" />
                  <SecurityRow label="Beta: análisis de sentimiento avanzado" desc="Solo plan Profesional · pendiente release" />
                  <SecurityRow on label="Multitenant aislado por país (RLS)" desc="Datos no cruzan fronteras" />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const KeyRow = ({ label, key1, rotated, warn }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 12, padding: 12, border: warn ? "1px solid #FDE68A" : "1px solid var(--border)", borderRadius: 8, background: warn ? "#FEF6E0" : "white" }}>
    <Icon name="key" size={16} style={{ color: warn ? "var(--warning)" : "var(--brand)" }} />
    <div style={{ flex: 1 }}>
      <div style={{ fontSize: 13, fontWeight: 500 }}>{label}</div>
      <div className="t-xs t-muted">Rotada {rotated} {warn && "· rotar recomendado cada 90 días"}</div>
    </div>
    <code className="t-mono" style={{ fontSize: 11, background: "var(--bg-surface-2)", padding: "2px 6px", borderRadius: 4 }}>{key1}</code>
    <button className="btn btn--secondary btn--sm"><Icon name="refresh-cw" size={11} /> Rotar</button>
  </div>
);

export { SuperMetrics, SuperSettings, SuperSystem }
