// @ts-nocheck
import React from 'react'
import { Icon } from '@/lib/icons'
import { useRouter } from '@/lib/router'

const AdminAuditLog = () => {
  const events = [
    { ts: "14:42:18", date: "Hoy", who: "Renzo Vega",     role: "admin",   action: "campaign.create",    resource: "Promo Día del Padre",    ip: "190.232.45.12", sev: "info" },
    { ts: "14:38:02", date: "Hoy", who: "María López",     role: "worker",  action: "conversation.take",  resource: "Conv #2847 (Ana Bermúdez)", ip: "201.218.7.89",  sev: "info" },
    { ts: "14:31:55", date: "Hoy", who: "Sistema",         role: "system",  action: "session.refreshed",  resource: "WhatsApp · jid=...000111", ip: "—",              sev: "ok" },
    { ts: "14:22:10", date: "Hoy", who: "Renzo Vega",     role: "admin",   action: "bot_config.update",  resource: "Tono cambiado a 'amigable'", ip: "190.232.45.12", sev: "warn" },
    { ts: "14:15:33", date: "Hoy", who: "Carlos Tejada",  role: "worker",  action: "contact.update",     resource: "Carla Ramos · tag 'vip'", ip: "190.232.45.12", sev: "info" },
    { ts: "13:50:01", date: "Hoy", who: "Renzo Vega",     role: "admin",   action: "user.invite",        resource: "camila.s@bodegasdoncarlos.pe", ip: "190.232.45.12", sev: "info" },
    { ts: "12:08:22", date: "Hoy", who: "Sistema",         role: "system",  action: "auth.failed",        resource: "Intento login: renzo@bodegasdoncarlos.pe · IP no reconocida", ip: "186.121.55.7", sev: "err" },
    { ts: "11:35:14", date: "Hoy", who: "Renzo Vega",     role: "admin",   action: "flow.publish",       resource: "Bienvenida v3.2",        ip: "190.232.45.12", sev: "warn" },
    { ts: "10:12:48", date: "Hoy", who: "Sistema",         role: "system",  action: "campaign.complete",  resource: "Reactivación inactivos · 1428/1432 enviados", ip: "—",        sev: "ok" },
    { ts: "09:00:02", date: "Hoy", who: "Sistema",         role: "system",  action: "campaign.start",    resource: "Reactivación inactivos", ip: "—",              sev: "info" },
    { ts: "23:45:10", date: "Ayer", who: "Patricia Ruiz", role: "admin",   action: "settings.update",    resource: "Webhook URL modificada", ip: "201.218.66.4",  sev: "warn" },
    { ts: "18:22:55", date: "Ayer", who: "Renzo Vega",     role: "admin",   action: "knowledge.upload",   resource: "Catálogo completo 2026.pdf", ip: "190.232.45.12", sev: "info" },
  ];

  const sevColor = s => ({ info: "var(--info)", ok: "var(--success)", warn: "var(--warning)", err: "var(--danger)" }[s]);
  const actionIcon = a => {
    if (a.includes("create") || a.includes("invite") || a.includes("upload")) return "plus";
    if (a.includes("update")) return "edit-3";
    if (a.includes("delete") || a.includes("remove")) return "trash-2";
    if (a.includes("auth")) return "key";
    if (a.includes("login") || a.includes("session")) return "log-in";
    if (a.includes("publish") || a.includes("complete") || a.includes("start")) return "send";
    if (a.includes("take")) return "user";
    return "circle";
  };

  return (
    <div className="page">
      <Breadcrumbs actions={
        <>
          <button className="btn btn--secondary btn--sm"><Icon name="download" size={13} /> Exportar CSV</button>
          <button className="btn btn--secondary btn--sm"><Icon name="shield-check" size={13} /> Reporte OWASP</button>
        </>
      } />
      <div className="page__body">
        <div className="page__head">
          <div>
            <div className="ttl">Auditoría</div>
            <div className="sub">Quién hizo qué y cuándo · log inmutable retenido por 90 días · OWASP ASVS V8</div>
          </div>
        </div>

        <div className="grid grid--4">
          <KPI label="Eventos hoy" icon="scroll-text" value="48" delta="+12%" trend="up" foot="vs promedio" />
          <KPI label="Cambios críticos" icon="shield-alert" value="3" delta="warn+publish" trend="flat" foot="requieren atención" />
          <KPI label="Logins fallidos" icon="lock" value="1" delta="hoy" trend="up" foot="IP fuera de Perú" />
          <KPI label="Retención" icon="archive" value="90 días" delta="ASVS L2" trend="flat" foot="cumplimiento" />
        </div>

        <div className="card">
          <div style={{ padding: "10px 14px", borderBottom: "1px solid var(--border-subtle)", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 10px", borderRadius: 8, background: "var(--bg-surface-2)", flex: "0 0 280px" }}>
              <Icon name="search" size={13} style={{ color: "var(--fg-tertiary)" }} />
              <input placeholder="Buscar usuario, acción o recurso…" style={{ border: "none", outline: "none", background: "transparent", fontSize: 13, width: "100%" }} />
            </div>
            <button className="btn btn--secondary btn--sm"><Icon name="user" size={12} /> Usuario</button>
            <button className="btn btn--secondary btn--sm"><Icon name="zap" size={12} /> Acción</button>
            <button className="btn btn--secondary btn--sm"><Icon name="alert-triangle" size={12} /> Severidad</button>
            <button className="btn btn--secondary btn--sm"><Icon name="calendar" size={12} /> Últimas 24h</button>
          </div>

          <table className="tbl">
            <thead>
              <tr>
                <th style={{ width: 100 }}>Hora</th>
                <th style={{ width: 60 }}>Sev.</th>
                <th>Usuario</th>
                <th>Acción</th>
                <th>Recurso</th>
                <th>IP origen</th>
              </tr>
            </thead>
            <tbody>
              {events.map((e, i) => {
                const prevDate = i > 0 ? events[i - 1].date : null;
                return (
                  <React.Fragment key={i}>
                    {e.date !== prevDate && (
                      <tr>
                        <td colSpan="6" style={{ background: "var(--bg-surface-2)", padding: "6px 14px", fontSize: 11, color: "var(--fg-tertiary)", textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 600 }}>{e.date}</td>
                      </tr>
                    )}
                    <tr>
                      <td className="t-sm t-mono t-muted">{e.ts}</td>
                      <td><span style={{ display: "inline-block", width: 8, height: 8, borderRadius: "50%", background: sevColor(e.sev) }}></span></td>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <div className="av av--sm" style={{ background: e.role === "system" ? "var(--fg-tertiary)" : e.role === "admin" ? "var(--brand)" : "var(--info)" }}>
                            {e.role === "system" ? <Icon name="server" size={11} color="white" /> : initials(e.who)}
                          </div>
                          <div style={{ fontSize: 13 }}>{e.who}</div>
                        </div>
                      </td>
                      <td>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                          <Icon name={actionIcon(e.action)} size={12} style={{ color: sevColor(e.sev) }} />
                          <code className="t-mono" style={{ fontSize: 12, color: "var(--fg-secondary)" }}>{e.action}</code>
                        </span>
                      </td>
                      <td className="t-sm">{e.resource}</td>
                      <td className="t-sm t-mono t-muted">{e.ip}</td>
                    </tr>
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export { AdminAuditLog }
