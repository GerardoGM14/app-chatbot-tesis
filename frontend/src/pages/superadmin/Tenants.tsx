// @ts-nocheck
import React from 'react'
import { Icon } from '@/lib/icons'
import { useRouter } from '@/lib/router'

const SuperTenants = () => {
  const { navigate } = useRouter();
  const [statusFilter, setStatusFilter] = React.useState("all");

  const tenants = [
    { id: 1, name: "Bodegas Don Carlos",    ruc: "20485551234", logo: "BC", color: "#FF6B1A", plan: "Profesional", waStatus: "online",  users: 6,  msgs: 18432, created: "feb 2026" },
    { id: 2, name: "Veterinaria Mascotas",  ruc: "20512334478", logo: "VM", color: "#10B981", plan: "Profesional", waStatus: "online",  users: 4,  msgs: 14211, created: "ene 2026" },
    { id: 3, name: "Inmobiliaria Sur",      ruc: "20602211889", logo: "IS", color: "#3B82F6", plan: "Profesional",  waStatus: "online",  users: 12, msgs: 12087, created: "nov 2025" },
    { id: 4, name: "Pollería Don Pepe",     ruc: "20488732112", logo: "DP", color: "#EF4444", plan: "Inicial",       waStatus: "online",  users: 2,  msgs: 9876,  created: "mar 2026" },
    { id: 5, name: "Distribuidora Andina",  ruc: "20512887766", logo: "DA", color: "#F97316", plan: "Profesional", waStatus: "offline", users: 8,  msgs: 7521,  created: "dic 2025" },
    { id: 6, name: "Boutique Ana Pérez",    ruc: "10456778821", logo: "AP", color: "#EC4899", plan: "Inicial",       waStatus: "online",  users: 1,  msgs: 7654,  created: "abr 2026" },
    { id: 7, name: "Hostal El Mirador",     ruc: "20498123456", logo: "HM", color: "#3B82F6", plan: "Inicial",       waStatus: "pending", users: 2,  msgs: 0,     created: "hace 3 días" },
    { id: 8, name: "Tortas Mama Lucha",     ruc: "20502334887", logo: "TM", color: "#EC4899", plan: "Inicial",       waStatus: "online",  users: 1,  msgs: 2103,  created: "ene 2026", suspended: true },
    { id: 9, name: "AutoServicio Lima",     ruc: "20612889541", logo: "AL", color: "#8B5CF6", plan: "Profesional", waStatus: "online",  users: 5,  msgs: 6541,  created: "feb 2026" },
    { id: 10, name: "Estudio Jurídico Vega", ruc: "20422553311", logo: "EJ", color: "#06B6D4", plan: "Profesional",  waStatus: "online",  users: 18, msgs: 4321,  created: "oct 2025" },
  ];

  const filtered = statusFilter === "all" ? tenants : tenants.filter(t => {
    if (statusFilter === "active") return !t.suspended && t.waStatus === "online";
    if (statusFilter === "suspended") return t.suspended;
    if (statusFilter === "pending") return t.waStatus === "pending";
    if (statusFilter === "offline") return t.waStatus === "offline";
    return true;
  });

  return (
    <div className="page">
      <Breadcrumbs actions={
        <>
          <button className="btn btn--secondary btn--sm"><Icon name="download" size={13} /> Exportar</button>
          <button className="btn btn--primary btn--sm" onClick={() => navigate("/superadmin/tenants/new")}><Icon name="plus" size={13} /> Nueva empresa</button>
        </>
      } />
      <div className="page__body">
        <div className="page__head">
          <div>
            <div className="ttl">Empresas registradas</div>
            <div className="sub">{tenants.length} tenants · gestiona alta, suspensión y configuración por empresa</div>
          </div>
        </div>

        <div className="card">
          <div style={{ padding: "10px 14px", borderBottom: "1px solid var(--border-subtle)", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 10px", borderRadius: 8, background: "var(--bg-surface-2)", flex: "0 0 320px" }}>
              <Icon name="search" size={13} style={{ color: "var(--fg-tertiary)" }} />
              <input placeholder="Buscar por nombre o RUC…" style={{ border: "none", outline: "none", background: "transparent", fontSize: 13, width: "100%" }} />
            </div>
            <div className="tabs" style={{ borderBottom: "none" }}>
              {[
                { id: "all", label: "Todas", n: tenants.length },
                { id: "active", label: "Activos", n: tenants.filter(t => !t.suspended && t.waStatus === "online").length },
                { id: "pending", label: "Pendientes QR", n: tenants.filter(t => t.waStatus === "pending").length },
                { id: "offline", label: "Sesión caída", n: tenants.filter(t => t.waStatus === "offline").length },
                { id: "suspended", label: "Suspendidos", n: tenants.filter(t => t.suspended).length },
              ].map(t => (
                <div key={t.id} className={"tabs__tab" + (statusFilter === t.id ? " is-active" : "")} onClick={() => setStatusFilter(t.id)} style={{ padding: "6px 10px", fontSize: 12.5 }}>
                  {t.label} <span className="badge badge--neutral" style={{ fontSize: 10, padding: "1px 5px", marginLeft: 4 }}>{t.n}</span>
                </div>
              ))}
            </div>
            <button className="btn btn--secondary btn--sm" style={{ marginLeft: "auto" }}><Icon name="filter" size={12} /> Plan</button>
          </div>

          <table className="tbl">
            <thead>
              <tr>
                <th>Empresa</th>
                <th>RUC</th>
                <th>Plan</th>
                <th>WhatsApp</th>
                <th>Usuarios</th>
                <th>Mensajes mes</th>
                <th>Alta</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(t => (
                <tr key={t.id} style={{ cursor: "pointer", opacity: t.suspended ? 0.55 : 1 }} onClick={() => navigate("/superadmin/tenants/" + t.id)}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 32, height: 32, borderRadius: 7, background: t.color, color: "white", display: "grid", placeItems: "center", fontSize: 11, fontWeight: 700 }}>{t.logo}</div>
                      <div>
                        <div style={{ fontWeight: 500, display: "flex", alignItems: "center", gap: 6 }}>
                          {t.name}
                          {t.suspended && <span className="badge badge--danger" style={{ fontSize: 9 }}>Suspendido</span>}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="t-mono t-sm">{t.ruc}</td>
                  <td>
                    <span className={"badge " + (t.plan === "Profesional" ? "badge--brand" : t.plan === "Profesional" ? "badge--info" : "badge--neutral")}>{t.plan}</span>
                  </td>
                  <td>
                    {t.waStatus === "online" && <span className="badge badge--success"><span className="dot"></span> En línea</span>}
                    {t.waStatus === "offline" && <span className="badge badge--danger"><Icon name="x-circle" size={11} /> Caída</span>}
                    {t.waStatus === "pending" && <span className="badge badge--warning"><Icon name="qr-code" size={11} /> Esperando QR</span>}
                  </td>
                  <td className="t-sm t-mono">{t.users}</td>
                  <td className="t-sm t-mono">{t.msgs.toLocaleString("es-PE")}</td>
                  <td className="t-sm t-muted">{t.created}</td>
                  <td style={{ textAlign: "right" }} onClick={e => e.stopPropagation()}>
                    <button className="btn btn--ghost btn--sm"><Icon name="more-horizontal" size={13} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const SuperTenantNew = () => {
  const { navigate } = useRouter();
  return (
    <div className="page">
      <Breadcrumbs actions={
        <>
          <button className="btn btn--ghost btn--sm" onClick={() => navigate("/superadmin/tenants")}>Cancelar</button>
          <button className="btn btn--primary btn--sm"><Icon name="check" size={13} /> Crear empresa</button>
        </>
      } />
      <div className="page__body">
        <div className="page__head">
          <div>
            <div className="ttl">Nueva empresa</div>
            <div className="sub">Creando un tenant aislado · se generará el QR de WhatsApp automáticamente</div>
          </div>
        </div>

        <div className="grid" style={{ gridTemplateColumns: "1.4fr 1fr" }}>
          <div className="card">
            <div className="card__head"><div className="card__title">Datos de la empresa</div></div>
            <div className="card__body" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <Field label="Nombre comercial" value="" />
              <Field label="Razón social" value="" />
              <div className="grid grid--2">
                <Field label="RUC" value="" mono />
                <Field label="País" value="Perú" />
              </div>
              <Field label="Ciudad" value="" />

              <hr className="hr" />

              <div className="t-xs t-muted" style={{ textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 500 }}>Administrador principal</div>
              <Field label="Email del Admin" value="" mono />
              <div className="field__hint" style={{ fontSize: 11.5, color: "var(--fg-tertiary)" }}>Se enviará una invitación a este email con un enlace de un solo uso para configurar su contraseña.</div>

              <hr className="hr" />

              <div className="field">
                <label className="field__label">Plan inicial</label>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  {[
                    { id: "basic", label: "Inicial", desc: "10K msg · 3 usuarios · S/ 49/mes", icon: "package" },
                    { id: "pro", label: "Profesional", desc: "50K msg · 15 usuarios · S/ 149/mes", icon: "zap", default: true },
                  ].map(p => (
                    <label key={p.id} style={{ padding: 12, borderRadius: 10, border: p.default ? "2px solid var(--brand)" : "1px solid var(--border)", background: p.default ? "var(--brand-soft)" : "white", cursor: "pointer" }}>
                      <Icon name={p.icon} size={16} style={{ color: p.default ? "var(--brand-active)" : "var(--fg-tertiary)", marginBottom: 4 }} />
                      <div style={{ fontSize: 13, fontWeight: 500 }}>{p.label}</div>
                      <div className="t-xs t-muted">{p.desc}</div>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="card">
              <div className="card__head"><div className="card__title">Qué pasará al crear</div></div>
              <div className="card__body" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  { icon: "database", t: "Tenant aislado en BD", s: "Row-Level Security · datos completamente separados" },
                  { icon: "key", t: "Espacio cifrado en storage", s: "Bucket privado AES-256 para RAG y media" },
                  { icon: "qr-code", t: "QR de WhatsApp generado", s: "Listo para que el Admin lo escanee" },
                  { icon: "mail", t: "Invitación al Admin", s: "Email con setup inicial · expira en 48h" },
                  { icon: "shield-check", t: "Audit log inicializado", s: "OWASP ASVS L2 desde el día 1" },
                ].map((s, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                    <div style={{ width: 28, height: 28, borderRadius: 6, background: "var(--brand-soft)", color: "var(--brand-active)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                      <Icon name={s.icon} size={13} />
                    </div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 500 }}>{s.t}</div>
                      <div className="t-xs t-muted">{s.s}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export { SuperTenantNew, SuperTenants }
