// @ts-nocheck
import React from 'react'
import { Icon } from '@/lib/icons'
import { useRouter } from '@/lib/router'

const AdminContacts = () => {
  const [selected, setSelected] = React.useState(null);

  const rows = [
    { id: 1, name: "Carla Ramos",       phone: "+51 987 654 321", last: "hace 2 min",  tags: ["cliente", "vip"],         segment: "VIP Lima",       msgs: 142, color: "#F97316", status: "active" },
    { id: 2, name: "Miguel Salinas",    phone: "+51 999 123 456", last: "hace 8 min",  tags: ["reclamo"],                segment: "—",              msgs: 8,   color: "#3B82F6", status: "active" },
    { id: 3, name: "Lorena Pinto",      phone: "+51 933 887 221", last: "hace 14 min", tags: ["consulta", "vip"],        segment: "VIP Lima",       msgs: 67,  color: "#10B981", status: "active" },
    { id: 4, name: "Diego Castañeda",   phone: "+51 911 446 778", last: "hace 22 min", tags: ["venta"],                  segment: "Compradores",    msgs: 23,  color: "#8B5CF6", status: "active" },
    { id: 5, name: "Ana Bermúdez",      phone: "+51 987 102 334", last: "hace 31 min", tags: ["reclamo", "urgente"],     segment: "—",              msgs: 6,   color: "#EC4899", status: "blocked" },
    { id: 6, name: "Jorge Mendoza",     phone: "+51 944 221 109", last: "hace 1 h",    tags: ["nuevo"],                  segment: "—",              msgs: 3,   color: "#F59E0B", status: "active" },
    { id: 7, name: "Patricia Solano",   phone: "+51 922 558 113", last: "hace 2 h",    tags: ["cliente"],                segment: "Compradores",    msgs: 19,  color: "#06B6D4", status: "active" },
    { id: 8, name: "Luis Fernández",    phone: "+51 967 442 880", last: "hace 3 h",    tags: ["cliente", "venta"],       segment: "Compradores",    msgs: 14,  color: "#84CC16", status: "active" },
    { id: 9, name: "María José Rivera", phone: "+51 988 776 554", last: "hace 5 h",    tags: ["vip", "delivery"],        segment: "VIP Lima",       msgs: 88,  color: "#EF4444", status: "active" },
    { id: 10, name: "Roberto Quispe",   phone: "+51 977 111 223", last: "hace 1 día",  tags: ["mayorista"],              segment: "B2B",            msgs: 156, color: "#A855F7", status: "active" },
  ];

  return (
    <div className="page">
      <Breadcrumbs actions={
        <>
          <button className="btn btn--secondary btn--sm"><Icon name="upload" size={13} /> Importar CSV</button>
          <button className="btn btn--secondary btn--sm"><Icon name="download" size={13} /> Exportar</button>
          <button className="btn btn--primary btn--sm"><Icon name="plus" size={13} /> Nuevo contacto</button>
        </>
      } />
      <div className="page__body">
        <div className="page__head">
          <div>
            <div className="ttl">Contactos</div>
            <div className="sub">2,847 contactos · CRM ligero conectado a tu inbox</div>
          </div>
        </div>

        <div className="grid grid--4">
          <KPI label="Total contactos" icon="users" value="2,847" delta="+47" trend="up" foot="últimos 30 días" />
          <KPI label="Activos último mes" icon="user-check" value="1,432" delta="50.3%" trend="up" foot="del total" />
          <KPI label="Con tag 'VIP'" icon="star" value="118" delta="+8" trend="up" foot="clientes premium" />
          <KPI label="Bloqueados" icon="user-x" value="7" delta="0" trend="flat" foot="no reciben mensajes" />
        </div>

        <div className="card">
          <div style={{ padding: "10px 14px", borderBottom: "1px solid var(--border-subtle)", display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 10px", borderRadius: 8, background: "var(--bg-surface-2)", flex: "0 0 320px" }}>
              <Icon name="search" size={13} style={{ color: "var(--fg-tertiary)" }} />
              <input placeholder="Buscar por nombre o teléfono…" style={{ border: "none", outline: "none", background: "transparent", fontSize: 13, width: "100%" }} />
            </div>
            <button className="btn btn--secondary btn--sm"><Icon name="tag" size={12} /> Tag <Icon name="chevron-down" size={11} /></button>
            <button className="btn btn--secondary btn--sm"><Icon name="users" size={12} /> Segmento <Icon name="chevron-down" size={11} /></button>
            <button className="btn btn--secondary btn--sm"><Icon name="filter" size={12} /> Más filtros</button>
            <div style={{ marginLeft: "auto", display: "flex", gap: 6, alignItems: "center" }}>
              <span style={{ fontSize: 11.5, color: "var(--fg-tertiary)" }}>Vista:</span>
              <button className="btn btn--secondary btn--sm" style={{ background: "var(--brand-soft)", color: "var(--brand-active)", borderColor: "var(--brand-soft-2)" }}><Icon name="list" size={12} /></button>
              <button className="btn btn--ghost btn--sm"><Icon name="grid-3x3" size={12} /></button>
            </div>
          </div>

          <table className="tbl">
            <thead>
              <tr>
                <th style={{ width: 30 }}><input type="checkbox" /></th>
                <th>Contacto</th>
                <th>Teléfono</th>
                <th>Última interacción</th>
                <th>Tags</th>
                <th>Segmento</th>
                <th>Mensajes</th>
                <th>Estado</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {rows.map(r => (
                <tr key={r.id} style={{ cursor: "pointer" }} onClick={() => setSelected(r)}>
                  <td onClick={e => e.stopPropagation()}><input type="checkbox" /></td>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div className="av av--md" style={{ background: r.color }}>{initials(r.name)}</div>
                      <div style={{ fontWeight: 500 }}>{r.name}</div>
                    </div>
                  </td>
                  <td className="t-mono t-sm">{r.phone}</td>
                  <td className="t-sm t-muted">{r.last}</td>
                  <td>
                    <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                      {r.tags.map(t => <span key={t} className="tag">{t}</span>)}
                    </div>
                  </td>
                  <td className="t-sm">{r.segment}</td>
                  <td className="t-sm t-mono">{r.msgs}</td>
                  <td>
                    {r.status === "active"
                      ? <span className="badge badge--success"><span className="dot"></span> Activo</span>
                      : <span className="badge badge--danger"><Icon name="ban" size={11} /> Bloqueado</span>}
                  </td>
                  <td style={{ textAlign: "right" }}>
                    <button className="btn btn--ghost btn--sm" onClick={e => e.stopPropagation()}><Icon name="more-horizontal" size={14} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selected && <ContactDrawer c={selected} onClose={() => setSelected(null)} />}
    </div>
  );
};

const ContactDrawer = ({ c, onClose }) => {
  const [tab, setTab] = React.useState("info");
  return (
    <>
      <div className="drawer__overlay" onClick={onClose}></div>
      <div className="drawer">
        <div style={{ padding: 20, borderBottom: "1px solid var(--border-subtle)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <button className="btn btn--ghost btn--icon" onClick={onClose}><Icon name="x" size={16} /></button>
            <div style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
              <button className="btn btn--secondary btn--sm"><Icon name="message-circle" size={13} /> Mensaje</button>
              <button className="btn btn--ghost btn--icon"><Icon name="more-vertical" size={16} /></button>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 12 }}>
            <div className="av av--xl" style={{ background: c.color }}>{initials(c.name)}</div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 600 }}>{c.name}</div>
              <div className="t-sm t-mono t-muted">{c.phone}</div>
              <div style={{ display: "flex", gap: 4, marginTop: 6 }}>
                {c.tags.map(t => <span key={t} className="tag">{t}</span>)}
                <button className="tag" style={{ borderStyle: "dashed", cursor: "pointer" }}>+ Tag</button>
              </div>
            </div>
          </div>
        </div>

        <div className="tabs" style={{ paddingLeft: 20 }}>
          {[
            { id: "info", label: "Información", icon: "info" },
            { id: "history", label: "Historial", icon: "message-circle" },
            { id: "notes", label: "Notas (3)", icon: "sticky-note" },
          ].map(t => (
            <div key={t.id} className={"tabs__tab" + (tab === t.id ? " is-active" : "")} onClick={() => setTab(t.id)} style={{ padding: "9px 12px", fontSize: 12.5 }}>
              <Icon name={t.icon} size={13} /> {t.label}
            </div>
          ))}
        </div>

        <div style={{ flex: 1, overflow: "auto" }}>
          {tab === "info" && (
            <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 18 }}>
              <Field label="Nombre completo" value={c.name} />
              <Field label="Teléfono / WhatsApp" value={c.phone} mono />
              <Field label="Segmento" value={c.segment} />
              <Field label="Mensajes intercambiados" value={c.msgs.toString()} mono />
              <Field label="Primera interacción" value="12 de marzo, 2026" />
              <Field label="Última interacción" value={c.last} />
              <Field label="Cumpleaños" value="—" />
              <Field label="Email" value="—" />
              <Field label="Notas adicionales" value="Cliente recurrente. Prefiere ser contactada por las tardes." textarea />
            </div>
          )}
          {tab === "history" && (
            <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 8 }}>
              {[
                { d: "Hoy 14:42", t: "Conversación", desc: "Consulta sobre delivery a Surco", who: "Bot" },
                { d: "Ayer 10:15", t: "Venta", desc: "Pisco Quebranta 750ml × 2", who: "Renzo V." },
                { d: "Hace 3 días", t: "Conversación", desc: "Preguntó por catálogo de vinos", who: "Bot" },
                { d: "Hace 1 semana", t: "Etiquetada", desc: "Agregada al segmento VIP Lima", who: "Sistema" },
              ].map((e, i) => (
                <div key={i} style={{ display: "flex", gap: 12, padding: 10, borderBottom: "1px solid var(--border-subtle)" }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: "var(--bg-surface-2)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                    <Icon name={e.t === "Venta" ? "shopping-bag" : e.t === "Etiquetada" ? "tag" : "message-circle"} size={14} style={{ color: "var(--fg-secondary)" }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 500 }}>{e.t} · <span style={{ color: "var(--fg-tertiary)", fontWeight: 400 }}>{e.desc}</span></div>
                    <div className="t-xs t-muted">{e.d} · {e.who}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
          {tab === "notes" && (
            <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 12 }}>
              <textarea className="input" rows={3} placeholder="Escribe una nota interna…" style={{ resize: "vertical" }} />
              <button className="btn btn--primary btn--sm" style={{ alignSelf: "flex-end" }}><Icon name="send" size={12} /> Agregar nota</button>
              {[
                { d: "hace 2 días", who: "Renzo V.", text: "Cliente solicitó factura electrónica. RUC: 20485551234" },
                { d: "hace 1 semana", who: "María L.", text: "Tuvimos un retraso con su pedido. Compensamos con descuento del 10% para próxima compra." },
                { d: "hace 1 mes", who: "Renzo V.", text: "Recomendación de Jorge Mendoza." },
              ].map((n, i) => (
                <div key={i} style={{ padding: 12, background: "#FEF6E0", border: "1px solid #FDE68A", borderRadius: 8 }}>
                  <div style={{ fontSize: 12.5 }}>{n.text}</div>
                  <div className="t-xs" style={{ color: "var(--warning-fg)", marginTop: 6, opacity: 0.7 }}>{n.who} · {n.d}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

const Field = ({ label, value, mono, textarea }) => (
  <div>
    <div className="t-xs t-muted" style={{ textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 4, fontWeight: 500 }}>{label}</div>
    {textarea
      ? <textarea className="input" rows={2} defaultValue={value} style={{ resize: "vertical" }} />
      : <input className="input" defaultValue={value} style={{ fontFamily: mono ? "var(--font-mono)" : "var(--font-sans)" }} />
    }
  </div>
);

export { AdminContacts, Field }
