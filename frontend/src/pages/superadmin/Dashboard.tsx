// @ts-nocheck
import React from 'react'
import { Icon } from '@/lib/icons'
import { useRouter } from '@/lib/router'

const SuperDashboard = () => {
  const { navigate } = useRouter();

  const problemTenants = [
    { id: 1, name: "Distribuidora Andina", logo: "DA", color: "#F97316", issue: "Sesión caída", severity: "danger", since: "hace 18 min" },
    { id: 2, name: "Hostal El Mirador",     logo: "HM", color: "#3B82F6", issue: "QR sin escanear (3 días)", severity: "warning", since: "hace 3 días" },
    { id: 3, name: "Tortas Mama Lucha",     logo: "TM", color: "#EC4899", issue: "Plan vencido", severity: "warning", since: "hace 1 día" },
    { id: 4, name: "AutoServicio Lima",     logo: "AL", color: "#8B5CF6", issue: "Errores Gemini > 5%", severity: "warning", since: "hace 2 h" },
  ];

  return (
    <div className="page">
      <Breadcrumbs actions={
        <>
          <button className="btn btn--secondary btn--sm"><Icon name="download" size={13} /> Reporte mensual</button>
          <button className="btn btn--primary btn--sm" onClick={() => navigate("/superadmin/tenants/new")}><Icon name="plus" size={13} /> Nueva empresa</button>
        </>
      } />
      <div className="page__body">
        <div className="alert alert--danger">
          <Icon name="alert-octagon" size={18} style={{ flexShrink: 0 }} />
          <div>
            <div className="alert__title">1 empresa con incidencia crítica</div>
            <div style={{ fontSize: 12.5 }}>Distribuidora Andina tiene su sesión de WhatsApp caída hace 18 minutos. Requiere intervención.</div>
          </div>
          <div className="alert__actions">
            <button className="btn btn--secondary btn--sm" onClick={() => navigate("/superadmin/tenants/1")}>Ir a la ficha</button>
          </div>
        </div>

        <div className="page__head">
          <div>
            <div className="ttl">Plataforma Quipu</div>
            <div className="sub">Vista global de toda la operación cross-tenant</div>
          </div>
        </div>

        <div className="grid grid--4">
          <KPI label="Tenants activos" icon="building-2" value="127" delta="+5" trend="up" foot="último mes" />
          <KPI label="Mensajes hoy" icon="send" value="38,421" delta="+12%" trend="up" foot="vs ayer (34,118)" />
          <KPI label="Sesiones WA activas" icon="qr-code" value="124/127" delta="97.6%" trend="up" foot="3 caídas" />
          <KPI label="Errores 24h" icon="alert-triangle" value="38" delta="+8" trend="down" foot="1 crítico" />
        </div>

        {/* Chart + Problem tenants */}
        <div className="grid" style={{ gridTemplateColumns: "1.4fr 1fr" }}>
          <div className="card">
            <div className="card__head">
              <div>
                <div className="card__title">Mensajes por día</div>
                <div className="card__sub">Volumen global de los últimos 30 días · todas las empresas</div>
              </div>
              <div style={{ marginLeft: "auto", fontSize: 11.5, color: "var(--fg-tertiary)" }}>Pico: 42,891 (hace 4 días)</div>
            </div>
            <div className="card__body" style={{ height: 260 }}>
              <LineChart />
            </div>
          </div>

          <div className="card">
            <div className="card__head">
              <div>
                <div className="card__title">Empresas con problemas</div>
                <div className="card__sub">{problemTenants.length} tenants requieren atención</div>
              </div>
            </div>
            <div style={{ padding: 0 }}>
              {problemTenants.map(t => (
                <div key={t.id} onClick={() => navigate("/superadmin/tenants/" + t.id)} style={{ padding: 12, borderBottom: "1px solid var(--border-subtle)", display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}>
                  <div style={{ width: 32, height: 32, borderRadius: 7, background: t.color, color: "white", display: "grid", placeItems: "center", fontSize: 11, fontWeight: 700, flexShrink: 0 }}>{t.logo}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13.5, fontWeight: 500 }}>{t.name}</div>
                    <div className="t-xs t-muted">{t.issue} · {t.since}</div>
                  </div>
                  <span className={"badge " + (t.severity === "danger" ? "badge--danger" : "badge--warning")}>
                    <Icon name={t.severity === "danger" ? "alert-octagon" : "alert-triangle"} size={11} />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* System alerts + Top tenants */}
        <div className="grid grid--2">
          <div className="card">
            <div className="card__head">
              <div>
                <div className="card__title">Alertas del sistema</div>
                <div className="card__sub">Eventos de infraestructura · últimas 24h</div>
              </div>
              <button className="btn btn--ghost btn--sm" style={{ marginLeft: "auto" }} onClick={() => navigate("/superadmin/system")}>Ver todas <Icon name="arrow-right" size={11} /></button>
            </div>
            <div className="card__body" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {[
                { sev: "err",  ts: "14:22", msg: "Sesión Baileys caída · tenant=42", sys: "WhatsApp" },
                { sev: "warn", ts: "13:58", msg: "Latencia Gemini > 3s en p95",       sys: "AI" },
                { sev: "ok",   ts: "13:00", msg: "Backup diario completado · 14 GB",   sys: "DB" },
                { sev: "info", ts: "12:15", msg: "Auto-scaling: pods 8 → 12",          sys: "GKE" },
              ].map((a, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: 10, borderRadius: 8, background: "var(--bg-surface-2)", fontSize: 12.5 }}>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: a.sev === "err" ? "var(--danger)" : a.sev === "warn" ? "var(--warning)" : a.sev === "ok" ? "var(--success)" : "var(--info)" }}></span>
                  <span className="t-mono" style={{ color: "var(--fg-tertiary)", fontSize: 11 }}>{a.ts}</span>
                  <span className="tag t-mono" style={{ fontSize: 10 }}>{a.sys}</span>
                  <span style={{ flex: 1 }}>{a.msg}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="card__head">
              <div>
                <div className="card__title">Top tenants por volumen</div>
                <div className="card__sub">Más mensajes este mes</div>
              </div>
            </div>
            <table className="tbl">
              <thead><tr><th>#</th><th>Empresa</th><th>Mensajes</th><th>Plan</th></tr></thead>
              <tbody>
                {[
                  { rank: 1, name: "Bodegas Don Carlos",    logo: "BC", color: "#FF6B1A", msgs: 18432, plan: "Profesional" },
                  { rank: 2, name: "Veterinaria Mascotas",  logo: "VM", color: "#10B981", msgs: 14211, plan: "Profesional" },
                  { rank: 3, name: "Inmobiliaria Sur",      logo: "IS", color: "#3B82F6", msgs: 12087, plan: "Profesional" },
                  { rank: 4, name: "Pollería Don Pepe",     logo: "DP", color: "#EF4444", msgs: 9876,  plan: "Inicial" },
                  { rank: 5, name: "Boutique Ana Pérez",    logo: "AP", color: "#EC4899", msgs: 7654,  plan: "Inicial" },
                ].map(r => (
                  <tr key={r.rank}>
                    <td className="t-mono t-sm t-muted">{r.rank}</td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ width: 28, height: 28, borderRadius: 6, background: r.color, color: "white", display: "grid", placeItems: "center", fontSize: 10, fontWeight: 700 }}>{r.logo}</div>
                        <span style={{ fontSize: 13, fontWeight: 500 }}>{r.name}</span>
                      </div>
                    </td>
                    <td className="t-sm t-mono">{r.msgs.toLocaleString("es-PE")}</td>
                    <td>
                      <span className={"badge " + (r.plan === "Profesional" ? "badge--brand" : r.plan === "Profesional" ? "badge--info" : "badge--neutral")}>{r.plan}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export { SuperDashboard }
