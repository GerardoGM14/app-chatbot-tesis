// @ts-nocheck
import React from 'react'
import { Icon } from '@/lib/icons'
import { useRouter } from '@/lib/router'

const AdminSettings = () => {
  const [tab, setTab] = React.useState("general");

  return (
    <div className="page">
      <Breadcrumbs actions={
        <>
          <button className="btn btn--ghost btn--sm"><Icon name="rotate-ccw" size={13} /> Descartar</button>
          <button className="btn btn--primary btn--sm"><Icon name="check" size={13} /> Guardar cambios</button>
        </>
      } />
      <div className="page__body">
        <div className="page__head">
          <div>
            <div className="ttl">Ajustes de la empresa</div>
            <div className="sub">Configuración general, plan, integraciones y seguridad</div>
          </div>
        </div>

        <div className="grid" style={{ gridTemplateColumns: "200px 1fr", gap: 24 }}>
          {/* Side nav */}
          <nav style={{ display: "flex", flexDirection: "column", gap: 1 }}>
            {[
              { id: "general", label: "General", icon: "building-2" },
              { id: "brand", label: "Marca", icon: "palette" },
              { id: "plan", label: "Plan y facturación", icon: "credit-card" },
              { id: "webhooks", label: "Webhooks", icon: "webhook" },
              { id: "api", label: "API keys", icon: "key" },
              { id: "security", label: "Seguridad", icon: "shield" },
              { id: "danger", label: "Zona peligrosa", icon: "alert-octagon" },
            ].map(s => (
              <button key={s.id} onClick={() => setTab(s.id)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", borderRadius: 6, textAlign: "left", fontSize: 13, background: tab === s.id ? "var(--brand-soft)" : "transparent", color: tab === s.id ? "var(--brand-active)" : "var(--fg-secondary)", fontWeight: tab === s.id ? 500 : 400 }}>
                <Icon name={s.icon} size={14} /> {s.label}
              </button>
            ))}
          </nav>

          {/* Content */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16, minWidth: 0 }}>
            {tab === "general" && (
              <div className="card">
                <div className="card__head">
                  <div className="card__title">Datos de la empresa</div>
                </div>
                <div className="card__body" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <Field label="Nombre comercial" value="Bodegas Don Carlos" />
                  <Field label="Razón social" value="Bodegas Don Carlos S.A.C." />
                  <div className="grid grid--2">
                    <Field label="RUC" value="20485551234" mono />
                    <Field label="Sector" value="Retail / Licorería" />
                  </div>
                  <div className="grid grid--2">
                    <Field label="País" value="Perú" />
                    <Field label="Ciudad" value="Lima" />
                  </div>
                  <Field label="Email principal" value="contacto@bodegasdoncarlos.pe" />
                  <Field label="Web" value="https://bodegasdoncarlos.pe" mono />
                </div>
              </div>
            )}

            {tab === "brand" && (
              <div className="card">
                <div className="card__head"><div className="card__title">Identidad de marca</div></div>
                <div className="card__body" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                  <div>
                    <label className="field__label">Logo</label>
                    <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 6 }}>
                      <div style={{ width: 72, height: 72, borderRadius: 12, background: "var(--brand)", color: "white", display: "grid", placeItems: "center", fontSize: 26, fontWeight: 700 }}>BC</div>
                      <div>
                        <button className="btn btn--secondary btn--sm"><Icon name="upload" size={13} /> Subir logo</button>
                        <button className="btn btn--ghost btn--sm" style={{ marginLeft: 6 }}>Eliminar</button>
                        <div className="t-xs t-muted" style={{ marginTop: 6 }}>PNG/SVG · mín. 256×256 · fondo transparente</div>
                      </div>
                    </div>
                  </div>
                  <Field label="Color primario" value="#FF6B1A" mono />
                  <Field label="Slogan (opcional)" value="Pisco y vinos peruanos, de la viña a tu puerta" />
                </div>
              </div>
            )}

            {tab === "plan" && (
              <>
                <div className="card" style={{ borderColor: "var(--brand-soft-2)" }}>
                  <div className="card__body" style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <div style={{ width: 48, height: 48, borderRadius: 10, background: "var(--brand-soft)", color: "var(--brand-active)", display: "grid", placeItems: "center" }}>
                      <Icon name="zap" size={20} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 15, fontWeight: 600 }}>Plan Profesional</div>
                      <div className="t-sm t-muted">Hasta 15 usuarios · 1 GB de RAG · 50,000 mensajes/mes · S/ 149/mes</div>
                    </div>
                    <button className="btn btn--secondary btn--sm">Cambiar plan</button>
                  </div>
                </div>

                <div className="grid grid--3">
                  <UsageRow label="Mensajes este mes" used="18,432" total="50,000" pct={0.37} />
                  <UsageRow label="Almacenamiento RAG" used="148 MB" total="500 MB" pct={0.296} />
                  <UsageRow label="Usuarios" used="6" total="10" pct={0.6} />
                </div>

                <div className="card">
                  <div className="card__head"><div className="card__title">Historial de facturación</div></div>
                  <table className="tbl">
                    <thead><tr><th>Período</th><th>Monto</th><th>Estado</th><th>Comprobante</th></tr></thead>
                    <tbody>
                      {[
                        { p: "Mayo 2026",    a: "S/ 149.00", s: "paid", inv: "F001-00142" },
                        { p: "Abril 2026",   a: "S/ 149.00", s: "paid", inv: "F001-00131" },
                        { p: "Marzo 2026",   a: "S/ 149.00", s: "paid", inv: "F001-00118" },
                        { p: "Febrero 2026", a: "S/ 149.00", s: "paid", inv: "F001-00105" },
                      ].map(r => (
                        <tr key={r.inv}>
                          <td className="t-sm">{r.p}</td>
                          <td className="t-sm t-mono">{r.a}</td>
                          <td><span className="badge badge--success"><Icon name="check" size={11} /> Pagado</span></td>
                          <td><a className="t-mono t-sm" style={{ color: "var(--brand)", cursor: "pointer" }}>{r.inv} <Icon name="external-link" size={11} /></a></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}

            {tab === "webhooks" && (
              <div className="card">
                <div className="card__head">
                  <div>
                    <div className="card__title">Webhooks salientes</div>
                    <div className="card__sub">Notifica a tus sistemas cuando ocurran eventos en Quipu</div>
                  </div>
                  <button className="btn btn--primary btn--sm" style={{ marginLeft: "auto" }}><Icon name="plus" size={13} /> Nuevo webhook</button>
                </div>
                <div className="card__body" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {[
                    { url: "https://erp.bodegasdoncarlos.pe/hooks/quipu", events: ["message.received", "conversation.closed"], status: "active" },
                    { url: "https://hooks.zapier.com/hooks/catch/189231/abc123", events: ["campaign.completed"], status: "active" },
                  ].map((w, i) => (
                    <div key={i} style={{ padding: 14, border: "1px solid var(--border)", borderRadius: 10, display: "flex", alignItems: "center", gap: 12 }}>
                      <Icon name="webhook" size={18} style={{ color: "var(--brand)" }} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div className="t-mono t-sm truncate">{w.url}</div>
                        <div style={{ display: "flex", gap: 4, marginTop: 4 }}>
                          {w.events.map(e => <span key={e} className="tag t-mono" style={{ fontSize: 10 }}>{e}</span>)}
                        </div>
                      </div>
                      <span className="badge badge--success"><span className="dot"></span> Activo</span>
                      <button className="btn btn--ghost btn--sm"><Icon name="more-horizontal" size={13} /></button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === "api" && (
              <div className="card">
                <div className="card__head">
                  <div>
                    <div className="card__title">API keys</div>
                    <div className="card__sub">Para integrar Quipu en tus sistemas vía REST · trata como secreto</div>
                  </div>
                  <button className="btn btn--primary btn--sm" style={{ marginLeft: "auto" }}><Icon name="key" size={13} /> Generar key</button>
                </div>
                <table className="tbl">
                  <thead><tr><th>Nombre</th><th>Key</th><th>Creada</th><th>Último uso</th><th>Permisos</th><th></th></tr></thead>
                  <tbody>
                    {[
                      { name: "ERP integration", k: "qpu_live_8f7a...c3b2", c: "hace 2 meses", u: "hace 5 min", p: "read, write" },
                      { name: "Reporting BI",     k: "qpu_live_a12f...5db1", c: "hace 1 mes",  u: "ayer",       p: "read-only" },
                    ].map((k, i) => (
                      <tr key={i}>
                        <td className="t-sm" style={{ fontWeight: 500 }}>{k.name}</td>
                        <td><code className="t-mono t-sm" style={{ background: "var(--bg-surface-2)", padding: "2px 6px", borderRadius: 4 }}>{k.k}</code></td>
                        <td className="t-sm t-muted">{k.c}</td>
                        <td className="t-sm t-muted">{k.u}</td>
                        <td className="t-sm">{k.p}</td>
                        <td><button className="btn btn--ghost btn--sm"><Icon name="trash-2" size={13} style={{ color: "var(--danger)" }} /></button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {tab === "security" && (
              <div className="card">
                <div className="card__head"><div className="card__title">Seguridad (OWASP ASVS L2)</div></div>
                <div className="card__body" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <SecurityRow on label="Requerir 2FA para todos los Admins" desc="Bloquea login sin segundo factor" />
                  <SecurityRow on label="Cierre de sesión por inactividad" desc="30 minutos sin actividad" />
                  <SecurityRow label="Restringir login por IP" desc="Solo IPs en allowlist pueden iniciar sesión" />
                  <SecurityRow on label="Notificar logins desde nuevos dispositivos" desc="Email al admin principal" />
                  <SecurityRow label="Exigir contraseña compleja" desc="Mín 12 caracteres, mayúsc + minúsc + número + símbolo" />
                  <SecurityRow on label="Cifrar conversaciones en reposo" desc="AES-256 sobre tu tenant aislado · obligatorio" disabled />
                </div>
              </div>
            )}

            {tab === "danger" && (
              <div className="card" style={{ borderColor: "#FCA5A5" }}>
                <div className="card__head"><div className="card__title" style={{ color: "var(--danger)" }}>Zona peligrosa</div></div>
                <div className="card__body" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  <DangerRow title="Desconectar WhatsApp" desc="La sesión se cerrará. Tendrás que volver a escanear el QR." action="Desconectar" />
                  <DangerRow title="Exportar todos los datos" desc="ZIP con conversaciones, contactos y configuración (cumplimiento)." action="Exportar" variant="secondary" />
                  <DangerRow title="Eliminar tenant" desc="Acción irreversible. Se eliminará TODO. Solo el Superadmin puede confirmar." action="Eliminar empresa" critical />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const UsageRow = ({ label, used, total, pct }) => (
  <div className="card" style={{ padding: 14 }}>
    <div className="t-xs t-muted" style={{ textTransform: "uppercase", letterSpacing: "0.04em", fontWeight: 500 }}>{label}</div>
    <div style={{ marginTop: 8, marginBottom: 8 }}>
      <span style={{ fontSize: 18, fontWeight: 600, fontFamily: "var(--font-mono)" }}>{used}</span>
      <span className="t-muted t-sm"> / {total}</span>
    </div>
    <div style={{ height: 6, background: "var(--bg-surface-2)", borderRadius: 999, overflow: "hidden" }}>
      <div style={{ width: (pct * 100) + "%", height: "100%", background: pct > 0.8 ? "var(--danger)" : pct > 0.6 ? "var(--warning)" : "var(--brand)", borderRadius: 999 }} />
    </div>
  </div>
);

const SecurityRow = ({ on: defaultOn, label, desc, disabled }) => {
  const [on, setOn] = React.useState(!!defaultOn);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: 12, borderRadius: 8 }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 13, fontWeight: 500 }}>{label} {disabled && <span className="tag" style={{ marginLeft: 6 }}>obligatorio</span>}</div>
        <div className="t-xs t-muted">{desc}</div>
      </div>
      <div className={"switch" + (on ? " is-on" : "") + (disabled ? " is-disabled" : "")} onClick={() => !disabled && setOn(!on)} style={{ opacity: disabled ? 0.6 : 1, cursor: disabled ? "not-allowed" : "pointer" }}></div>
    </div>
  );
};

const DangerRow = ({ title, desc, action, critical, variant }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 14, padding: 14, border: critical ? "1px solid #FCA5A5" : "1px solid var(--border)", borderRadius: 10, background: critical ? "var(--danger-soft)" : "white" }}>
    <div style={{ flex: 1 }}>
      <div style={{ fontSize: 13.5, fontWeight: 600, color: critical ? "var(--danger-fg)" : "var(--fg-primary)" }}>{title}</div>
      <div className="t-xs" style={{ color: critical ? "var(--danger-fg)" : "var(--fg-tertiary)", opacity: critical ? 0.85 : 1 }}>{desc}</div>
    </div>
    <button className={"btn btn--sm " + (critical ? "btn--danger" : variant === "secondary" ? "btn--secondary" : "btn--danger-outline")}>{action}</button>
  </div>
);

export { AdminSettings }
