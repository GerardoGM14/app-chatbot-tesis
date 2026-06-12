// @ts-nocheck
import React from 'react'
import { Icon } from '@/lib/icons'
import { useRouter } from '@/lib/router'


const WorkerFlows = () => {
  const flows = [
    { id: 1, name: "Bienvenida nuevo contacto",     state: "published", lastEdit: "Renzo · hace 2 días",  myDraft: false },
    { id: 2, name: "Captura de leads",               state: "published", lastEdit: "Patricia · hace 1 sem.", myDraft: false },
    { id: 3, name: "Calificación de reclamos",       state: "draft",     lastEdit: "Tú · hace 30 min",  myDraft: true },
    { id: 4, name: "Reactivación inactivos",         state: "published", lastEdit: "Renzo · ayer",          myDraft: false },
    { id: 5, name: "Encuesta NPS post-venta",        state: "published", lastEdit: "Patricia · hace 2 sem.", myDraft: false },
  ];

  return (
    <div className="page">
      <Breadcrumbs />
      <div className="page__body">
        <div className="page__head">
          <div>
            <div className="ttl">Flujos conversacionales</div>
            <div className="sub">Puedes editar como borrador · un Admin debe revisar y publicar</div>
          </div>
        </div>

        <div className="alert alert--warning">
          <Icon name="info" size={16} style={{ flexShrink: 0, marginTop: 1 }} />
          <div>
            <div className="alert__title">Permisos limitados</div>
            <div style={{ fontSize: 12.5 }}>Como Trabajador puedes <strong>editar y guardar borradores</strong>, pero no publicar ni eliminar flujos. Un Admin debe revisar tus cambios.</div>
          </div>
        </div>

        <div className="grid grid--3">
          {flows.map(f => (
            <div key={f.id} className="card" style={{ padding: 16 }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 14 }}>
                <div style={{ width: 40, height: 40, borderRadius: 8, background: "var(--bg-surface-2)", color: "var(--brand)", display: "grid", placeItems: "center" }}>
                  <Icon name="git-branch" size={18} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 2 }}>{f.name}</div>
                  {f.state === "published"
                    ? <span className="badge badge--success"><span className="dot"></span> Publicado</span>
                    : <span className="badge badge--warning"><Icon name="edit-3" size={10} /> {f.myDraft ? "Tu borrador" : "Borrador"}</span>}
                </div>
              </div>
              <div className="t-xs t-muted" style={{ marginBottom: 12 }}>{f.lastEdit}</div>
              <div style={{ display: "flex", gap: 6 }}>
                <button className="btn btn--secondary btn--sm" style={{ flex: 1 }}><Icon name="eye" size={12} /> Ver</button>
                <button className="btn btn--primary btn--sm" style={{ flex: 1 }}><Icon name="edit-3" size={12} /> Editar como borrador</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const WorkerContacts = () => {
  const rows = [
    { id: 1, name: "Carla Ramos",       phone: "+51 987 654 321", last: "hace 2 min",  tags: ["cliente", "vip"], color: "#F97316" },
    { id: 2, name: "Ana Bermúdez",      phone: "+51 987 102 334", last: "hace 31 min", tags: ["reclamo"], color: "#EC4899" },
    { id: 3, name: "Miguel Salinas",    phone: "+51 999 123 456", last: "hace 8 min",  tags: ["reclamo"], color: "#3B82F6" },
    { id: 4, name: "Lorena Pinto",      phone: "+51 933 887 221", last: "hace 14 min", tags: ["consulta", "vip"], color: "#10B981" },
    { id: 5, name: "Diego Castañeda",   phone: "+51 911 446 778", last: "hace 22 min", tags: ["venta"], color: "#8B5CF6" },
    { id: 6, name: "Jorge Mendoza",     phone: "+51 944 221 109", last: "hace 1 h",    tags: ["nuevo"], color: "#F59E0B" },
  ];

  return (
    <div className="page">
      <Breadcrumbs />
      <div className="page__body">
        <div className="page__head">
          <div>
            <div className="ttl">Contactos</div>
            <div className="sub">Vista de solo lectura · puedes agregar tags y notas internas</div>
          </div>
        </div>

        <div className="card">
          <div style={{ padding: "10px 14px", borderBottom: "1px solid var(--border-subtle)", display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 10px", borderRadius: 8, background: "var(--bg-surface-2)", flex: "0 0 280px" }}>
              <Icon name="search" size={13} style={{ color: "var(--fg-tertiary)" }} />
              <input placeholder="Buscar contacto…" style={{ border: "none", outline: "none", background: "transparent", fontSize: 13, width: "100%" }} />
            </div>
            <span style={{ marginLeft: "auto", fontSize: 11.5, color: "var(--fg-tertiary)" }}><Icon name="lock" size={11} /> Solo lectura</span>
          </div>
          <table className="tbl">
            <thead><tr><th>Contacto</th><th>Teléfono</th><th>Tags</th><th>Última interacción</th><th></th></tr></thead>
            <tbody>
              {rows.map(r => (
                <tr key={r.id}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div className="av av--md" style={{ background: r.color }}>{initials(r.name)}</div>
                      <div style={{ fontWeight: 500 }}>{r.name}</div>
                    </div>
                  </td>
                  <td className="t-mono t-sm">{r.phone}</td>
                  <td><div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>{r.tags.map(t => <span key={t} className="tag">{t}</span>)}</div></td>
                  <td className="t-sm t-muted">{r.last}</td>
                  <td style={{ textAlign: "right" }}>
                    <button className="btn btn--ghost btn--sm"><Icon name="tag" size={13} /></button>
                    <button className="btn btn--ghost btn--sm"><Icon name="sticky-note" size={13} /></button>
                    <button className="btn btn--ghost btn--sm"><Icon name="message-circle" size={13} /></button>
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

const WorkerStats = () => {
  return (
    <div className="page">
      <Breadcrumbs actions={
        <button className="btn btn--secondary btn--sm"><Icon name="calendar" size={13} /> Esta semana</button>
      } />
      <div className="page__body">
        <div className="page__head">
          <div>
            <div className="ttl">Mis estadísticas</div>
            <div className="sub">Tu desempeño como agente · datos de los últimos 7 días</div>
          </div>
        </div>

        <div className="grid grid--4">
          <KPI label="Conversaciones atendidas" icon="messages-square" value="142" delta="+12%" trend="up" foot="vs semana pasada" />
          <KPI label="Tiempo medio respuesta" icon="timer" value="1m 22s" delta="-18s" trend="up" foot="ranking: #1 del equipo" />
          <KPI label="NPS recibido" icon="star" value="9.1" delta="+0.4" trend="up" foot="objetivo: 8.5" />
          <KPI label="Conversaciones cerradas" icon="check-circle-2" value="98%" delta="139/142" trend="up" foot="3 abiertas" />
        </div>

        {/* Ranking */}
        <div className="grid" style={{ gridTemplateColumns: "1.4fr 1fr" }}>
          <div className="card">
            <div className="card__head">
              <div>
                <div className="card__title">Ranking del equipo</div>
                <div className="card__sub">Esta semana · todos los agentes</div>
              </div>
            </div>
            <div style={{ padding: 0 }}>
              {[
                { rank: 1, name: "María López",    convs: 142, nps: 9.1, you: true,  color: "#10B981" },
                { rank: 2, name: "Carlos Tejada",  convs: 118, nps: 8.4, you: false, color: "#3B82F6" },
                { rank: 3, name: "Renzo Vega",     convs: 87,  nps: 8.7, you: false, color: "#FF6B1A" },
                { rank: 4, name: "Patricia Ruiz",  convs: 42,  nps: 7.9, you: false, color: "#8B5CF6" },
              ].map(a => (
                <div key={a.rank} style={{ padding: 14, borderBottom: "1px solid var(--border-subtle)", display: "flex", alignItems: "center", gap: 14, background: a.you ? "var(--brand-soft)" : "white" }}>
                  <div style={{ width: 28, height: 28, borderRadius: "50%", background: a.rank === 1 ? "#FACC15" : a.rank === 2 ? "#D4D4D8" : a.rank === 3 ? "#FB923C" : "var(--bg-surface-2)", color: a.rank <= 3 ? "white" : "var(--fg-tertiary)", display: "grid", placeItems: "center", fontWeight: 700, fontSize: 12, fontFamily: "var(--font-mono)", flexShrink: 0 }}>
                    {a.rank}
                  </div>
                  <div className="av av--md" style={{ background: a.color }}>{initials(a.name)}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>{a.name} {a.you && <span className="badge badge--brand" style={{ marginLeft: 6 }}>Tú</span>}</div>
                    <div className="t-xs t-muted">{a.convs} conversaciones · NPS {a.nps}</div>
                  </div>
                  {a.rank === 1 && <Icon name="trophy" size={20} style={{ color: "#EAB308" }} />}
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="card__head"><div className="card__title">Tu semana</div></div>
            <div className="card__body" style={{ height: 220 }}>
              <WeekChart />
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div className="card">
          <div className="card__head">
            <div>
              <div className="card__title">Logros desbloqueados</div>
              <div className="card__sub">Tu progreso como agente</div>
            </div>
          </div>
          <div className="card__body">
            <div className="grid" style={{ gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
              {[
                { icon: "zap",        label: "Velocidad",  desc: "Respuesta < 30s",    unlocked: true },
                { icon: "trophy",     label: "Top semanal", desc: "#1 esta semana",     unlocked: true },
                { icon: "heart",      label: "NPS perfecto", desc: "10 valoraciones 10",   unlocked: true },
                { icon: "flame",      label: "Racha",       desc: "30 días consecutivos", unlocked: false },
              ].map(a => (
                <div key={a.label} style={{ padding: 14, textAlign: "center", border: "1px solid var(--border)", borderRadius: 10, opacity: a.unlocked ? 1 : 0.45 }}>
                  <div style={{ width: 44, height: 44, borderRadius: "50%", background: a.unlocked ? "var(--brand-soft)" : "var(--bg-surface-2)", color: a.unlocked ? "var(--brand-active)" : "var(--fg-tertiary)", display: "grid", placeItems: "center", margin: "0 auto 8px" }}>
                    <Icon name={a.icon} size={20} />
                  </div>
                  <div style={{ fontSize: 12.5, fontWeight: 600 }}>{a.label}</div>
                  <div className="t-xs t-muted">{a.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const WeekChart = () => {
  const days = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
  const vals = [22, 28, 31, 24, 26, 8, 3];
  const W = 320, H = 180, pad = 26;
  const max = Math.max(...vals);
  const bw = (W - pad * 2) / days.length * 0.55;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" style={{ width: "100%", height: "100%" }}>
      {days.map((d, i) => {
        const v = vals[i];
        const h = (v / max) * (H - pad * 2);
        const x = pad + ((W - pad * 2) / days.length) * i + ((W - pad * 2) / days.length - bw) / 2;
        const y = H - pad - h;
        const isToday = i === 4;
        return (
          <g key={d}>
            <rect x={x} y={y} width={bw} height={h} rx="3" fill={isToday ? "var(--brand)" : "var(--brand-soft-2)"} />
            <text x={x + bw / 2} y={y - 4} fontSize="10" fill="var(--fg-secondary)" textAnchor="middle" fontFamily="var(--font-mono)" fontWeight={isToday ? 600 : 400}>{v}</text>
            <text x={x + bw / 2} y={H - pad + 14} fontSize="10" fill="var(--fg-muted)" textAnchor="middle" fontFamily="var(--font-mono)">{d}</text>
          </g>
        );
      })}
    </svg>
  );
};

const WorkerProfile = () => {
  return (
    <div className="page">
      <Breadcrumbs actions={
        <>
          <button className="btn btn--ghost btn--sm">Cancelar</button>
          <button className="btn btn--primary btn--sm"><Icon name="check" size={13} /> Guardar cambios</button>
        </>
      } />
      <div className="page__body">
        <div className="page__head">
          <div>
            <div className="ttl">Mi perfil</div>
            <div className="sub">Tus datos personales y preferencias de notificación</div>
          </div>
        </div>

        <div className="grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
          <div className="card">
            <div className="card__head"><div className="card__title">Información personal</div></div>
            <div className="card__body" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div className="av av--xl" style={{ background: "#10B981", width: 72, height: 72, fontSize: 22 }}>ML</div>
                <div>
                  <button className="btn btn--secondary btn--sm"><Icon name="upload" size={13} /> Cambiar foto</button>
                  <div className="t-xs t-muted" style={{ marginTop: 6 }}>PNG/JPG · máx 2 MB</div>
                </div>
              </div>
              <Field label="Nombre completo" value="María López Aguilar" />
              <Field label="Email corporativo" value="maria.lopez@bodegasdoncarlos.pe" mono />
              <Field label="Teléfono" value="+51 987 432 109" mono />
              <Field label="Rol" value="Trabajadora · Agente de atención" />
              <Field label="Zona horaria" value="América/Lima (UTC-5)" />
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="card">
              <div className="card__head"><div className="card__title">Seguridad</div></div>
              <div className="card__body" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <button className="btn btn--secondary"><Icon name="key" size={13} /> Cambiar contraseña</button>
                <div style={{ display: "flex", alignItems: "center", gap: 10, padding: 12, background: "var(--success-soft)", borderRadius: 8, border: "1px solid #BBF7D0" }}>
                  <Icon name="shield-check" size={18} style={{ color: "var(--success)" }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 500, color: "var(--success-fg)" }}>2FA activado</div>
                    <div className="t-xs" style={{ color: "var(--success-fg)", opacity: 0.8 }}>Authenticator app</div>
                  </div>
                  <button className="btn btn--ghost btn--sm">Gestionar</button>
                </div>
                <div className="t-xs t-muted">Último cambio de contraseña hace 3 meses</div>
              </div>
            </div>

            <div className="card">
              <div className="card__head"><div className="card__title">Notificaciones</div></div>
              <div className="card__body" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <ToggleRow on label="Nueva conversación asignada" />
                <ToggleRow on label="Mensaje en conversación que atiendo" />
                <ToggleRow label="Mención en notas internas" />
                <ToggleRow on label="Cambios al bot del tenant" />
                <ToggleRow label="Reporte semanal por email" />
                <ToggleRow on label="Sonido al recibir mensaje" />
              </div>
            </div>
          </div>
        </div>

        <div className="card" style={{ borderColor: "#FCA5A5" }}>
          <div className="card__head"><div className="card__title" style={{ color: "var(--danger)" }}>Cuenta</div></div>
          <div className="card__body" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, padding: 14, border: "1px solid var(--border)", borderRadius: 10 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13.5, fontWeight: 600 }}>Cerrar todas las sesiones</div>
                <div className="t-xs t-muted">Cierra tu cuenta en todos los dispositivos donde tengas sesión iniciada</div>
              </div>
              <button className="btn btn--secondary btn--sm">Cerrar sesiones</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ToggleRow = ({ on: defaultOn, label }) => {
  const [on, setOn] = React.useState(!!defaultOn);
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "6px 0" }}>
      <span style={{ fontSize: 13 }}>{label}</span>
      <div className={"switch" + (on ? " is-on" : "")} onClick={() => setOn(!on)}></div>
    </div>
  );
};

export { WorkerContacts, WorkerFlows, WorkerProfile, WorkerStats }
