// @ts-nocheck
import React from 'react'
import { Icon } from '@/lib/icons'
import { useRouter } from '@/lib/router'

const AdminCampaigns = () => {
  const { navigate } = useRouter();
  const [tab, setTab] = React.useState("all");

  const rows = [
    { id: 1, name: "Promo Día del Padre",   state: "scheduled", recipients: 1240, sent: 0,    failed: 0,  date: "sáb 14 jun · 10:00", segment: "Compradores",      icon: "calendar-clock" },
    { id: 2, name: "Vinos Reserva 2026",     state: "sending",   recipients: 856,  sent: 412,  failed: 3,  date: "Ahora · 14:22",       segment: "VIP Lima",          icon: "loader" },
    { id: 3, name: "Reactivación inactivos", state: "completed", recipients: 1432, sent: 1428, failed: 4,  date: "hace 3 días",         segment: "Inactivos 90d",     icon: "check-circle-2" },
    { id: 4, name: "Catálogo de pisco",      state: "completed", recipients: 247,  sent: 245,  failed: 2,  date: "hace 1 semana",       segment: "Compradores",      icon: "check-circle-2" },
    { id: 5, name: "Welcome B2B",            state: "draft",     recipients: 38,   sent: 0,    failed: 0,  date: "—",                   segment: "B2B Mayoristas",    icon: "edit-3" },
    { id: 6, name: "Encuesta NPS",           state: "completed", recipients: 856,  sent: 856,  failed: 0,  date: "hace 2 semanas",      segment: "VIP Lima",          icon: "check-circle-2" },
    { id: 7, name: "Black Friday 2025",      state: "completed", recipients: 2103, sent: 2089, failed: 14, date: "29 nov 2025",         segment: "Todos",             icon: "check-circle-2" },
  ];

  const filtered = tab === "all" ? rows : rows.filter(r => r.state === tab);

  return (
    <div className="page">
      <Breadcrumbs actions={
        <>
          <button className="btn btn--secondary btn--sm"><Icon name="bar-chart-3" size={13} /> Reportes</button>
          <button className="btn btn--primary btn--sm" onClick={() => navigate("/admin/campaigns/new")}><Icon name="plus" size={13} /> Nueva campaña</button>
        </>
      } />
      <div className="page__body">
        <div className="page__head">
          <div>
            <div className="ttl">Campañas</div>
            <div className="sub">Envíos masivos a tus contactos · respeta los límites de WhatsApp Business</div>
          </div>
        </div>

        <div className="grid grid--4">
          <KPI label="Enviadas este mes" icon="megaphone" value="4" delta="+2" trend="up" foot="vs mayo (2)" />
          <KPI label="Mensajes totales" icon="send" value="4,683" delta="+38%" trend="up" foot="último mes" />
          <KPI label="Tasa entrega" icon="check-circle-2" value="99.4%" delta="+0.2pp" trend="up" foot="95% mín. WhatsApp" />
          <KPI label="Tasa lectura" icon="eye" value="78.2%" delta="+5pp" trend="up" foot="leídas en 24h" />
        </div>

        <div className="card">
          <div style={{ padding: "10px 14px", borderBottom: "1px solid var(--border-subtle)", display: "flex", alignItems: "center", gap: 10 }}>
            <div className="tabs" style={{ borderBottom: "none" }}>
              {[
                { id: "all", label: "Todas", n: rows.length },
                { id: "scheduled", label: "Programadas", n: rows.filter(r => r.state === "scheduled").length },
                { id: "sending", label: "Enviando", n: rows.filter(r => r.state === "sending").length },
                { id: "completed", label: "Completadas", n: rows.filter(r => r.state === "completed").length },
                { id: "draft", label: "Borradores", n: rows.filter(r => r.state === "draft").length },
              ].map(t => (
                <div key={t.id} className={"tabs__tab" + (tab === t.id ? " is-active" : "")} onClick={() => setTab(t.id)} style={{ padding: "6px 10px", fontSize: 12.5 }}>
                  {t.label} <span className="badge badge--neutral" style={{ fontSize: 10, padding: "1px 5px", marginLeft: 4 }}>{t.n}</span>
                </div>
              ))}
            </div>
            <div style={{ marginLeft: "auto", display: "flex", gap: 6, alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "5px 10px", borderRadius: 8, background: "var(--bg-surface-2)", width: 240 }}>
                <Icon name="search" size={13} style={{ color: "var(--fg-tertiary)" }} />
                <input placeholder="Buscar campaña…" style={{ border: "none", outline: "none", background: "transparent", fontSize: 12.5, width: "100%" }} />
              </div>
            </div>
          </div>
          <table className="tbl">
            <thead>
              <tr>
                <th>Campaña</th>
                <th>Audiencia</th>
                <th>Destinatarios</th>
                <th>Enviados</th>
                <th>Tasa éxito</th>
                <th>Estado</th>
                <th>Fecha</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(r => {
                const successRate = r.sent > 0 ? ((r.sent - r.failed) / r.sent * 100).toFixed(1) : "—";
                return (
                  <tr key={r.id} style={{ cursor: "pointer" }} onClick={() => navigate("/admin/campaigns/" + r.id)}>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ width: 32, height: 32, borderRadius: 7, background: r.state === "sending" ? "var(--brand-soft)" : r.state === "completed" ? "var(--success-soft)" : r.state === "scheduled" ? "var(--info-soft)" : "var(--bg-surface-2)", color: r.state === "sending" ? "var(--brand-active)" : r.state === "completed" ? "var(--success-fg)" : r.state === "scheduled" ? "var(--info-fg)" : "var(--fg-tertiary)", display: "grid", placeItems: "center" }}>
                          <Icon name={r.icon} size={14} />
                        </div>
                        <div style={{ fontWeight: 500 }}>{r.name}</div>
                      </div>
                    </td>
                    <td className="t-sm t-muted">{r.segment}</td>
                    <td className="t-sm t-mono">{r.recipients.toLocaleString("es-PE")}</td>
                    <td className="t-sm t-mono">
                      {r.state === "sending"
                        ? <span><strong>{r.sent}</strong> <span className="t-muted">/ {r.recipients}</span></span>
                        : r.sent.toLocaleString("es-PE")}
                    </td>
                    <td className="t-sm t-mono">{successRate !== "—" ? successRate + "%" : "—"}</td>
                    <td>
                      {r.state === "scheduled" && <span className="badge badge--info"><Icon name="calendar-clock" size={11} /> Programada</span>}
                      {r.state === "sending" && <span className="badge badge--brand"><Icon name="loader-2" size={11} style={{ animation: "spin 1s linear infinite" }} /> Enviando</span>}
                      {r.state === "completed" && <span className="badge badge--success"><Icon name="check" size={11} /> Completada</span>}
                      {r.state === "draft" && <span className="badge badge--neutral"><Icon name="edit-3" size={11} /> Borrador</span>}
                    </td>
                    <td className="t-sm t-muted">{r.date}</td>
                    <td onClick={e => e.stopPropagation()} style={{ textAlign: "right" }}>
                      <button className="btn btn--ghost btn--sm"><Icon name="more-horizontal" size={13} /></button>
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

export { AdminCampaigns }
