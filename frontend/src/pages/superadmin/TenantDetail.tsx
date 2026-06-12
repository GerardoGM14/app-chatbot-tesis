// @ts-nocheck
import React from 'react'
import { Icon } from '@/lib/icons'
import { useRouter } from '@/lib/router'

const SuperTenantDetail = () => {
  const [tab, setTab] = React.useState("general");

  return (
    <div className="page">
      <Breadcrumbs actions={
        <>
          <button className="btn btn--secondary btn--sm"><Icon name="external-link" size={13} /> Entrar como Admin</button>
          <button className="btn btn--danger-outline btn--sm"><Icon name="ban" size={13} /> Suspender</button>
        </>
      } />
      <div className="page__body">
        <div style={{ display: "flex", alignItems: "center", gap: 16, padding: 18, background: "white", borderRadius: 12, border: "1px solid var(--border)" }}>
          <div style={{ width: 56, height: 56, borderRadius: 10, background: "#FF6B1A", color: "white", display: "grid", placeItems: "center", fontSize: 20, fontWeight: 700 }}>BC</div>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ fontSize: 18, fontWeight: 600 }}>Bodegas Don Carlos</div>
              <span className="badge badge--info">Profesional</span>
              <span className="badge badge--success"><span className="dot"></span> Activo</span>
            </div>
            <div className="t-sm t-muted" style={{ marginTop: 2 }}>RUC 20485551234 · alta feb 2026 · 6 usuarios · 18,432 mensajes este mes</div>
          </div>
          <div style={{ display: "flex", gap: 16, fontSize: 12 }}>
            <Quick label="Sesión WA" value="En línea" color="var(--success)" />
            <Quick label="Plan" value="S/ 149/mes" color="var(--brand)" />
            <Quick label="Próx. cobro" value="14 jun" color="var(--fg-secondary)" />
          </div>
        </div>

        <div className="tabs">
          {[
            { id: "general", label: "General", icon: "info" },
            { id: "whatsapp", label: "WhatsApp", icon: "qr-code" },
            { id: "users", label: "Usuarios (6)", icon: "users" },
            { id: "usage", label: "Uso", icon: "bar-chart-3" },
            { id: "logs", label: "Logs", icon: "scroll-text" },
            { id: "billing", label: "Billing", icon: "credit-card" },
          ].map(t => (
            <div key={t.id} className={"tabs__tab" + (tab === t.id ? " is-active" : "")} onClick={() => setTab(t.id)}>
              <Icon name={t.icon} size={14} /> {t.label}
            </div>
          ))}
        </div>

        {tab === "general" && (
          <div className="grid" style={{ gridTemplateColumns: "1.4fr 1fr" }}>
            <div className="card">
              <div className="card__head"><div className="card__title">Datos de la empresa</div></div>
              <div className="card__body" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <Field label="Nombre comercial" value="Bodegas Don Carlos" />
                <Field label="Razón social" value="Bodegas Don Carlos S.A.C." />
                <div className="grid grid--2">
                  <Field label="RUC" value="20485551234" mono />
                  <Field label="País / Ciudad" value="Perú · Lima" />
                </div>
                <Field label="Email principal" value="renzo@bodegasdoncarlos.pe" mono />
              </div>
            </div>
            <div className="card">
              <div className="card__head"><div className="card__title">Plan y estado</div></div>
              <div className="card__body" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <DRow label="Plan actual" value={<span className="badge badge--info">Profesional · S/ 149/mes</span>} />
                <DRow label="Estado" value={<span className="badge badge--success"><span className="dot"></span> Activo</span>} />
                <DRow label="Alta" value="14 feb 2026" />
                <DRow label="Próximo cobro" value="14 jun 2026" />
                <DRow label="Método de pago" value="Visa ····2849" mono />
                <hr className="hr" />
                <button className="btn btn--secondary btn--sm">Cambiar plan</button>
                <button className="btn btn--danger-outline btn--sm">Suspender tenant</button>
              </div>
            </div>
          </div>
        )}

        {tab === "whatsapp" && (
          <div className="card">
            <div className="card__body" style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <div style={{ width: 56, height: 56, borderRadius: "50%", background: "#25D366", display: "grid", placeItems: "center", color: "white" }}>
                <Icon name="message-circle" size={24} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 16, fontWeight: 600 }}>+51 987 000 111</div>
                <div className="t-sm t-muted">Sesión Baileys · vinculada hace 47 días</div>
                <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
                  <span className="badge badge--success"><span className="dot"></span> En línea</span>
                  <span className="badge badge--neutral t-mono">jid=51987000111@s.whatsapp.net</span>
                </div>
              </div>
              <button className="btn btn--secondary btn--sm"><Icon name="refresh-cw" size={13} /> Regenerar QR</button>
              <button className="btn btn--danger-outline btn--sm"><Icon name="unplug" size={13} /> Desconectar</button>
            </div>
          </div>
        )}

        {tab === "users" && (
          <div className="card">
            <table className="tbl">
              <thead><tr><th>Usuario</th><th>Email</th><th>Rol</th><th>2FA</th><th>Último acceso</th></tr></thead>
              <tbody>
                {[
                  { n: "Renzo Vega",     e: "renzo@bodegasdoncarlos.pe",      r: "admin",  ts: "Ahora",     fa: true,  c: "#FF6B1A" },
                  { n: "Patricia Ruiz",  e: "patricia.r@bodegasdoncarlos.pe", r: "admin",  ts: "ayer",       fa: true,  c: "#8B5CF6" },
                  { n: "María López",     e: "maria.lopez@bodegasdoncarlos.pe", r: "worker", ts: "hace 12 min", fa: true,  c: "#10B981" },
                  { n: "Carlos Tejada",  e: "carlos.t@bodegasdoncarlos.pe",   r: "worker", ts: "hace 2 h",  fa: false, c: "#3B82F6" },
                  { n: "Diego Pacheco",  e: "diego.p@bodegasdoncarlos.pe",    r: "worker", ts: "hace 1 sem", fa: false, c: "#F59E0B" },
                  { n: "Camila Soto",    e: "camila.s@bodegasdoncarlos.pe",   r: "worker", ts: "—",         fa: false, c: "#EC4899" },
                ].map((u, i) => (
                  <tr key={i}>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div className="av av--md" style={{ background: u.c }}>{initials(u.n)}</div>
                        <span style={{ fontWeight: 500 }}>{u.n}</span>
                      </div>
                    </td>
                    <td className="t-mono t-sm">{u.e}</td>
                    <td>
                      {u.r === "admin"
                        ? <span className="badge badge--brand"><Icon name="user-cog" size={11} /> Admin</span>
                        : <span className="badge badge--info"><Icon name="headset" size={11} /> Trabajador</span>}
                    </td>
                    <td>{u.fa ? <Icon name="shield-check" size={14} style={{ color: "var(--success)" }} /> : <Icon name="shield-off" size={14} style={{ color: "var(--fg-muted)" }} />}</td>
                    <td className="t-sm t-muted">{u.ts}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "usage" && (
          <>
            <div className="grid grid--3">
              <UsageRow label="Mensajes este mes" used="18,432" total="50,000" pct={0.37} />
              <UsageRow label="Almacenamiento RAG" used="148 MB" total="500 MB" pct={0.296} />
              <UsageRow label="Tokens Gemini" used="2.4M" total="∞" pct={0.45} />
            </div>
            <div className="card">
              <div className="card__head">
                <div className="card__title">Mensajes mes a mes</div>
              </div>
              <div className="card__body" style={{ height: 220 }}>
                <LineChart />
              </div>
            </div>
          </>
        )}

        {tab === "logs" && (
          <div className="card" style={{ fontFamily: "var(--font-mono)", fontSize: 11.5, padding: 16, color: "var(--fg-secondary)", background: "#0F0F11", border: "none" }}>
            {[
              { ts: "14:42:18", lvl: "info", msg: "session.authenticated · jid=51987000111@s.whatsapp.net" },
              { ts: "14:42:02", lvl: "info", msg: "message.received · from=51987654321 · len=23" },
              { ts: "14:41:58", lvl: "ok",   msg: "campaign.completed · id=CMP-2026-0042 · sent=856" },
              { ts: "14:41:14", lvl: "warn", msg: "ai.latency=2841ms · model=gemini-flash · over_p95" },
              { ts: "14:40:33", lvl: "info", msg: "rag.search · q=\"delivery surco\" · 3 chunks · 142ms" },
              { ts: "14:40:01", lvl: "info", msg: "message.sent · to=51987654321 · status=delivered" },
              { ts: "14:39:42", lvl: "info", msg: "flow.triggered · id=bienvenida-v3" },
              { ts: "14:39:18", lvl: "err",  msg: "webhook.failed · url=https://erp... · 504 Gateway Timeout" },
            ].map((l, i) => (
              <div key={i} style={{ display: "flex", gap: 12, padding: "4px 0" }}>
                <span style={{ color: "#71717A" }}>{l.ts}</span>
                <span style={{ color: l.lvl === "err" ? "#F87171" : l.lvl === "warn" ? "#FBBF24" : l.lvl === "ok" ? "#4ADE80" : "#60A5FA", minWidth: 40 }}>{l.lvl}</span>
                <span style={{ color: "#D4D4D8" }}>{l.msg}</span>
              </div>
            ))}
          </div>
        )}

        {tab === "billing" && (
          <div className="card">
            <div className="card__head"><div className="card__title">Historial de facturación · simulado</div></div>
            <table className="tbl">
              <thead><tr><th>Período</th><th>Plan</th><th>Monto</th><th>Estado</th><th>Comprobante</th></tr></thead>
              <tbody>
                {[
                  { p: "Mayo 2026",    a: "S/ 149.00", s: "paid",    inv: "F001-00142" },
                  { p: "Abril 2026",   a: "S/ 149.00", s: "paid",    inv: "F001-00131" },
                  { p: "Marzo 2026",   a: "S/ 149.00", s: "paid",    inv: "F001-00118" },
                  { p: "Febrero 2026", a: "S/ 49.00",  s: "paid",    inv: "F001-00105" },
                ].map(r => (
                  <tr key={r.inv}>
                    <td className="t-sm">{r.p}</td>
                    <td><span className="badge badge--info">Profesional</span></td>
                    <td className="t-sm t-mono">{r.a}</td>
                    <td><span className="badge badge--success"><Icon name="check" size={11} /> Pagado</span></td>
                    <td><a className="t-mono t-sm" style={{ color: "var(--brand)", cursor: "pointer" }}>{r.inv} <Icon name="external-link" size={11} /></a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

const Quick = ({ label, value, color }) => (
  <div>
    <div className="t-xs t-muted" style={{ textTransform: "uppercase", letterSpacing: "0.04em", fontWeight: 500 }}>{label}</div>
    <div style={{ fontSize: 13, fontWeight: 600, color, marginTop: 2 }}>{value}</div>
  </div>
);

const DRow = ({ label, value }) => (
  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0", fontSize: 13 }}>
    <span className="t-muted">{label}</span>
    <span style={{ fontWeight: 500 }}>{value}</span>
  </div>
);

export { SuperTenantDetail }
