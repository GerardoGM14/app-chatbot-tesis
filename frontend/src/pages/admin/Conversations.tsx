// @ts-nocheck
import React from 'react'
import { Icon } from '@/lib/icons'
import { useRouter } from '@/lib/router'

const AdminConversations = () => {
  const [selected, setSelected] = React.useState(null);
  const [filter, setFilter] = React.useState("all");

  const rows = [
    { id: 1, name: "Carla Ramos", phone: "+51 987 654 321", msg: "Gracias, lo recibo mañana entonces", state: "bot", agent: "Bot", time: "hace 2 min", date: "Hoy, 14:42", tags: ["cliente", "delivery"], color: "#F97316", count: 12 },
    { id: 2, name: "Miguel Salinas", phone: "+51 999 123 456", msg: "Necesito hablar con un humano por favor", state: "escalated", agent: "María L.", time: "hace 8 min", date: "Hoy, 14:36", tags: ["reclamo"], color: "#3B82F6", count: 8 },
    { id: 3, name: "Lorena Pinto", phone: "+51 933 887 221", msg: "¿Tienen pisco Quebranta en stock?", state: "bot", agent: "Bot", time: "hace 14 min", date: "Hoy, 14:30", tags: ["consulta", "vip"], color: "#10B981", count: 4 },
    { id: 4, name: "Diego Castañeda", phone: "+51 911 446 778", msg: "Listo, ya hice la transferencia", state: "closed", agent: "Renzo V.", time: "hace 22 min", date: "Hoy, 14:22", tags: ["venta"], color: "#8B5CF6", count: 23 },
    { id: 5, name: "Ana Bermúdez", phone: "+51 987 102 334", msg: "Mi pedido nunca llegó 😡", state: "escalated", agent: "Sin asignar", time: "hace 31 min", date: "Hoy, 14:13", tags: ["reclamo", "urgente"], color: "#EC4899", count: 6 },
    { id: 6, name: "Jorge Mendoza", phone: "+51 944 221 109", msg: "Quiero el catálogo de vinos por favor", state: "bot", agent: "Bot", time: "hace 1 h", date: "Hoy, 13:44", tags: ["nuevo"], color: "#F59E0B", count: 3 },
    { id: 7, name: "Patricia Solano", phone: "+51 922 558 113", msg: "¿Aceptan Yape?", state: "closed", agent: "Renzo V.", time: "hace 2 h", date: "Hoy, 12:51", tags: ["cliente"], color: "#06B6D4", count: 7 },
    { id: 8, name: "Luis Fernández", phone: "+51 967 442 880", msg: "Perfecto, muchas gracias 🙏", state: "closed", agent: "Bot", time: "hace 3 h", date: "Hoy, 11:33", tags: ["cliente", "venta"], color: "#84CC16", count: 14 },
  ];

  const filtered = filter === "all" ? rows : rows.filter(r => r.state === filter);

  return (
    <div className="page">
      <Breadcrumbs actions={
        <>
          <button className="btn btn--secondary btn--sm"><Icon name="download" size={13} /> Exportar CSV</button>
          <button className="btn btn--secondary btn--sm"><Icon name="filter" size={13} /> Filtros avanzados</button>
        </>
      } />
      <div className="page__body">
        <div className="page__head">
          <div>
            <div className="ttl">Conversaciones</div>
            <div className="sub">Historial completo de chats con tus contactos · solo lectura</div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid--4">
          <KPI label="Total hoy" icon="messages-square" value="284" delta="+12%" trend="up" foot="vs ayer (253)" />
          <KPI label="Resueltas por bot" icon="bot" value="223" delta="78.5%" trend="up" foot="objetivo 75%" />
          <KPI label="Escaladas" icon="alert-triangle" value="44" delta="-5" trend="up" foot="atendidas por humanos" />
          <KPI label="Sin asignar" icon="user-x" value="7" delta="3 nuevas" trend="flat" foot="esperando agente" />
        </div>

        <div className="card">
          <div style={{ padding: "10px 14px", borderBottom: "1px solid var(--border-subtle)", display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 10px", borderRadius: 8, background: "var(--bg-surface-2)", flex: "0 0 320px" }}>
              <Icon name="search" size={13} style={{ color: "var(--fg-tertiary)" }} />
              <input placeholder="Buscar por contacto, teléfono o contenido…" style={{ border: "none", outline: "none", background: "transparent", fontSize: 13, width: "100%" }} />
            </div>
            <div className="tabs" style={{ borderBottom: "none", marginLeft: 8 }}>
              {[
                { id: "all", label: "Todas", n: rows.length },
                { id: "bot", label: "Bot", n: rows.filter(r => r.state === "bot").length },
                { id: "escalated", label: "Escaladas", n: rows.filter(r => r.state === "escalated").length },
                { id: "closed", label: "Cerradas", n: rows.filter(r => r.state === "closed").length },
              ].map(t => (
                <div key={t.id} className={"tabs__tab" + (filter === t.id ? " is-active" : "")} onClick={() => setFilter(t.id)} style={{ padding: "6px 10px", fontSize: 12.5 }}>
                  {t.label} <span className="badge badge--neutral" style={{ fontSize: 10, padding: "1px 5px", marginLeft: 4 }}>{t.n}</span>
                </div>
              ))}
            </div>
            <div style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
              <button className="btn btn--secondary btn--sm"><Icon name="calendar" size={12} /> Últimos 7 días</button>
              <button className="btn btn--secondary btn--sm"><Icon name="tag" size={12} /> Tags</button>
            </div>
          </div>
          <table className="tbl">
            <thead>
              <tr>
                <th style={{ width: 30 }}><input type="checkbox" /></th>
                <th>Contacto</th>
                <th>Último mensaje</th>
                <th>Tags</th>
                <th>Estado</th>
                <th>Asignado a</th>
                <th>Mensajes</th>
                <th>Fecha</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(r => (
                <tr key={r.id} style={{ cursor: "pointer" }} onClick={() => setSelected(r)}>
                  <td onClick={e => e.stopPropagation()}><input type="checkbox" /></td>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div className="av av--md" style={{ background: r.color }}>{initials(r.name)}</div>
                      <div>
                        <div style={{ fontWeight: 500 }}>{r.name}</div>
                        <div className="t-xs t-muted t-mono">{r.phone}</div>
                      </div>
                    </div>
                  </td>
                  <td className="truncate" style={{ maxWidth: 280, color: "var(--fg-secondary)" }}>{r.msg}</td>
                  <td>
                    <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                      {r.tags.map(t => <span key={t} className="tag">{t}</span>)}
                    </div>
                  </td>
                  <td>
                    {r.state === "bot" && <span className="badge badge--brand"><Icon name="bot" size={11} /> Bot</span>}
                    {r.state === "escalated" && <span className="badge badge--warning"><Icon name="alert-triangle" size={11} /> Escalada</span>}
                    {r.state === "closed" && <span className="badge badge--neutral"><Icon name="check" size={11} /> Cerrada</span>}
                  </td>
                  <td className="t-sm">{r.agent}</td>
                  <td className="t-sm t-mono">{r.count}</td>
                  <td className="t-sm t-muted">{r.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ padding: "10px 14px", borderTop: "1px solid var(--border-subtle)", display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 12, color: "var(--fg-tertiary)" }}>
            <span>Mostrando 1–{filtered.length} de 284 conversaciones</span>
            <div style={{ display: "flex", gap: 4 }}>
              <button className="btn btn--ghost btn--sm" disabled><Icon name="chevron-left" size={13} /></button>
              <button className="btn btn--ghost btn--sm">1</button>
              <button className="btn btn--ghost btn--sm" style={{ background: "var(--brand-soft)", color: "var(--brand-active)" }}>2</button>
              <button className="btn btn--ghost btn--sm">3</button>
              <span style={{ padding: "0 6px" }}>…</span>
              <button className="btn btn--ghost btn--sm">36</button>
              <button className="btn btn--ghost btn--sm"><Icon name="chevron-right" size={13} /></button>
            </div>
          </div>
        </div>
      </div>

      {selected && <ChatDrawer conv={selected} onClose={() => setSelected(null)} />}
    </div>
  );
};

const ChatDrawer = ({ conv, onClose }) => (
  <>
    <div className="drawer__overlay" onClick={onClose}></div>
    <div className="drawer drawer--lg">
      {/* header */}
      <div style={{ padding: 16, borderBottom: "1px solid var(--border-subtle)", display: "flex", alignItems: "center", gap: 12 }}>
        <button className="btn btn--ghost btn--icon" onClick={onClose}><Icon name="x" size={16} /></button>
        <div className="av av--lg" style={{ background: conv.color }}>{initials(conv.name)}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 600 }}>{conv.name}</div>
          <div className="t-xs t-mono t-muted">{conv.phone}</div>
        </div>
        <button className="btn btn--secondary btn--sm"><Icon name="external-link" size={13} /> Abrir en inbox</button>
        <button className="btn btn--ghost btn--icon"><Icon name="more-vertical" size={16} /></button>
      </div>

      {/* meta */}
      <div style={{ padding: "10px 16px", borderBottom: "1px solid var(--border-subtle)", background: "var(--bg-surface-2)", display: "flex", gap: 16, fontSize: 11.5, color: "var(--fg-tertiary)" }}>
        <span><Icon name="calendar" size={12} style={{ marginRight: 4 }} /> {conv.date}</span>
        <span><Icon name="user" size={12} style={{ marginRight: 4 }} /> {conv.agent}</span>
        <span><Icon name="message-circle" size={12} style={{ marginRight: 4 }} /> {conv.count} mensajes</span>
        <span style={{ marginLeft: "auto" }}>{conv.tags.map(t => <span key={t} className="tag" style={{ marginLeft: 4 }}>{t}</span>)}</span>
      </div>

      {/* chat */}
      <div style={{ flex: 1, overflow: "auto", padding: 20, background: "#ECE5DD" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ alignSelf: "center", padding: "4px 10px", background: "rgba(255,255,255,0.7)", borderRadius: 8, fontSize: 11, color: "var(--fg-secondary)" }}>Hoy</div>
          <ChatBubble side="in" time="14:13">Hola, mi pedido nunca llegó 😡</ChatBubble>
          <ChatBubble side="in" time="14:13">Lo pedí hace 3 días</ChatBubble>
          <ChatBubble side="out" bot time="14:13">Hola Ana, lamento muchísimo el inconveniente 🙏 Permíteme revisar tu pedido. ¿Podrías darme el número de orden?</ChatBubble>
          <ChatBubble side="in" time="14:14">#ORD-2847</ChatBubble>
          <ChatBubble side="out" bot time="14:14">Gracias. Veo que tu pedido #ORD-2847 fue despachado el lunes 26 de mayo pero el courier marcó "destinatario no disponible". Voy a derivarte con un humano para coordinar reenvío 🚚</ChatBubble>
          <div style={{ alignSelf: "center", padding: "4px 10px", background: "var(--warning-soft)", borderRadius: 8, fontSize: 11, color: "var(--warning-fg)" }}>
            <Icon name="alert-triangle" size={11} style={{ marginRight: 4 }} /> Escalada · esperando agente
          </div>
        </div>
      </div>

      {/* notes */}
      <div style={{ padding: 12, borderTop: "1px solid var(--border-subtle)", background: "var(--bg-surface-2)", display: "flex", gap: 8, alignItems: "center", fontSize: 11.5, color: "var(--fg-tertiary)" }}>
        <Icon name="lock" size={12} /> Solo lectura · esta vista es para auditoría
      </div>
    </div>
  </>
);

const ChatBubble = ({ side, bot, time, children }) => (
  <div className={"wa-bubble wa-bubble--" + side} style={{ alignSelf: side === "in" ? "flex-start" : "flex-end" }}>
    {bot && <div style={{ fontSize: 11, color: "var(--brand-active)", fontWeight: 600, marginBottom: 2, display: "flex", alignItems: "center", gap: 4 }}><Icon name="bot" size={11} /> Carlitos · Bot</div>}
    {children}
    <span className="time">{time} {side === "out" && "✓✓"}</span>
  </div>
);

export { AdminConversations, ChatBubble }
