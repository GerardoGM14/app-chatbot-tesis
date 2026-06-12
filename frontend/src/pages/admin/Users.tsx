// @ts-nocheck
import React from 'react'
import { Icon } from '@/lib/icons'
import { useRouter } from '@/lib/router'

const AdminUsers = () => {
  const [showInvite, setShowInvite] = React.useState(false);

  const users = [
    { id: 1, name: "Renzo Vega",     email: "renzo@bodegasdoncarlos.pe",      role: "admin",   status: "active",   last: "Ahora",            color: "#FF6B1A" },
    { id: 2, name: "María López",     email: "maria.lopez@bodegasdoncarlos.pe", role: "worker",  status: "active",   last: "hace 12 min",      color: "#10B981" },
    { id: 3, name: "Carlos Tejada",  email: "carlos.t@bodegasdoncarlos.pe",   role: "worker",  status: "active",   last: "hace 2 h",         color: "#3B82F6" },
    { id: 4, name: "Patricia Ruiz",  email: "patricia.r@bodegasdoncarlos.pe", role: "admin",   status: "active",   last: "ayer",             color: "#8B5CF6" },
    { id: 5, name: "Diego Pacheco",  email: "diego.p@bodegasdoncarlos.pe",    role: "worker",  status: "inactive", last: "hace 1 semana",    color: "#F59E0B" },
    { id: 6, name: "Camila Soto",    email: "camila.s@bodegasdoncarlos.pe",   role: "worker",  status: "pending",  last: "—",                color: "#EC4899" },
  ];

  return (
    <div className="page">
      <Breadcrumbs actions={
        <>
          <button className="btn btn--secondary btn--sm"><Icon name="download" size={13} /> Exportar</button>
          <button className="btn btn--primary btn--sm" onClick={() => setShowInvite(true)}><Icon name="user-plus" size={13} /> Invitar usuario</button>
        </>
      } />
      <div className="page__body">
        <div className="page__head">
          <div>
            <div className="ttl">Usuarios del tenant</div>
            <div className="sub">Equipo con acceso a Bodegas Don Carlos · 6 usuarios · 2 admins, 4 trabajadores</div>
          </div>
        </div>

        <div className="grid grid--4">
          <KPI label="Usuarios totales" icon="users" value="6" delta="+1" trend="up" foot="último mes" />
          <KPI label="Activos hoy" icon="user-check" value="4" delta="66%" trend="up" foot="del total" />
          <KPI label="Plan permite" icon="layers" value="10" delta="4 disponibles" trend="flat" foot="plan Profesional · S/ 149" />
          <KPI label="2FA habilitado" icon="shield-check" value="3/6" delta="50%" trend="down" foot="recomendado: 100%" />
        </div>

        <div className="card">
          <div style={{ padding: "10px 14px", borderBottom: "1px solid var(--border-subtle)", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 10px", borderRadius: 8, background: "var(--bg-surface-2)", flex: "0 0 280px" }}>
              <Icon name="search" size={13} style={{ color: "var(--fg-tertiary)" }} />
              <input placeholder="Buscar usuario…" style={{ border: "none", outline: "none", background: "transparent", fontSize: 13, width: "100%" }} />
            </div>
            <button className="btn btn--secondary btn--sm"><Icon name="user-cog" size={12} /> Rol</button>
            <button className="btn btn--secondary btn--sm"><Icon name="circle" size={12} /> Estado</button>
          </div>

          <table className="tbl">
            <thead>
              <tr>
                <th>Usuario</th>
                <th>Email</th>
                <th>Rol</th>
                <th>Estado</th>
                <th>2FA</th>
                <th>Último acceso</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div className="av av--md" style={{ background: u.color }}>{initials(u.name)}</div>
                      <div style={{ fontWeight: 500 }}>{u.name}</div>
                    </div>
                  </td>
                  <td className="t-sm t-mono">{u.email}</td>
                  <td>
                    {u.role === "admin"
                      ? <span className="badge badge--brand"><Icon name="user-cog" size={11} /> Admin</span>
                      : <span className="badge badge--info"><Icon name="headset" size={11} /> Trabajador</span>}
                  </td>
                  <td>
                    {u.status === "active" && <span className="badge badge--success"><span className="dot"></span> Activo</span>}
                    {u.status === "inactive" && <span className="badge badge--neutral"><span className="dot"></span> Inactivo</span>}
                    {u.status === "pending" && <span className="badge badge--warning"><Icon name="mail" size={11} /> Invitación pendiente</span>}
                  </td>
                  <td>
                    {u.id <= 3 ? <span style={{ color: "var(--success)" }}><Icon name="shield-check" size={14} /></span> : <span style={{ color: "var(--fg-muted)" }}><Icon name="shield-off" size={14} /></span>}
                  </td>
                  <td className="t-sm t-muted">{u.last}</td>
                  <td style={{ textAlign: "right" }}>
                    <div style={{ display: "flex", gap: 4, justifyContent: "flex-end" }}>
                      <button className="btn btn--ghost btn--sm"><Icon name="edit-3" size={13} /></button>
                      <button className="btn btn--ghost btn--sm"><Icon name="more-horizontal" size={13} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="alert alert--info">
          <Icon name="shield" size={16} style={{ flexShrink: 0, marginTop: 1 }} />
          <div>
            <div className="alert__title">OWASP ASVS L2 · Buenas prácticas</div>
            <div style={{ fontSize: 12.5 }}>Solo 3 de 6 usuarios tienen 2FA activado. Considera obligar 2FA para todos los usuarios con rol Admin desde <a style={{ color: "var(--brand)", cursor: "pointer" }}>Ajustes · Seguridad</a>.</div>
          </div>
        </div>
      </div>

      {showInvite && <InviteModal onClose={() => setShowInvite(false)} />}
    </div>
  );
};

const InviteModal = ({ onClose }) => {
  const [role, setRole] = React.useState("worker");
  return (
    <>
      <div className="modal__overlay" onClick={onClose}></div>
      <div className="modal" style={{ position: "fixed", top: "50%", left: "50%", transform: "translate(-50%, -50%)", zIndex: 81 }}>
        <div className="modal__head">
          <div className="modal__title">Invitar nuevo usuario</div>
          <button className="modal__close" onClick={onClose}><Icon name="x" size={16} /></button>
        </div>
        <div className="modal__body" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="field">
            <label className="field__label">Email del invitado</label>
            <input className="input input--lg" type="email" placeholder="colaborador@bodegasdoncarlos.pe" />
            <div className="field__hint">Recibirá un correo con un enlace de un solo uso (expira en 48h).</div>
          </div>
          <div className="field">
            <label className="field__label">Rol</label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {[
                { id: "admin", label: "Administrador", desc: "Acceso total al tenant", icon: "user-cog" },
                { id: "worker", label: "Trabajador", desc: "Solo bandeja + flujos (draft)", icon: "headset" },
              ].map(r => (
                <label key={r.id} style={{ padding: 12, borderRadius: 10, border: role === r.id ? "2px solid var(--brand)" : "1px solid var(--border)", cursor: "pointer", background: role === r.id ? "var(--brand-soft)" : "white" }}>
                  <input type="radio" name="role" checked={role === r.id} onChange={() => setRole(r.id)} style={{ display: "none" }} />
                  <Icon name={r.icon} size={16} style={{ color: role === r.id ? "var(--brand-active)" : "var(--fg-tertiary)", marginBottom: 6 }} />
                  <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 2 }}>{r.label}</div>
                  <div className="t-xs t-muted">{r.desc}</div>
                </label>
              ))}
            </div>
          </div>
          <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12.5, color: "var(--fg-secondary)" }}>
            <input type="checkbox" defaultChecked style={{ accentColor: "var(--brand)" }} /> Requerir 2FA al primer inicio de sesión
          </label>
        </div>
        <div className="modal__foot">
          <button className="btn btn--ghost" onClick={onClose}>Cancelar</button>
          <button className="btn btn--primary"><Icon name="send" size={13} /> Enviar invitación</button>
        </div>
      </div>
    </>
  );
};

export { AdminUsers }
