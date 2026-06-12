// @ts-nocheck
import React from 'react'
import { Icon } from '@/lib/icons'
import { useRouter } from '@/lib/router'

const WorkerInbox = () => {
  const [tab, setTab] = React.useState("mine");
  const [selectedId, setSelectedId] = React.useState(2);
  const [message, setMessage] = React.useState("");
  const [showCommands, setShowCommands] = React.useState(false);

  const convs = [
    { id: 1, name: "Carla Ramos",       phone: "+51 987 654 321", last: "Gracias, lo recibo mañana entonces",  time: "14:42", unread: 0, mode: "bot",       agent: "Bot", color: "#F97316", typing: false, tags: ["cliente", "vip"] },
    { id: 2, name: "Ana Bermúdez",      phone: "+51 987 102 334", last: "Mi pedido nunca llegó 😡",            time: "14:13", unread: 3, mode: "human",     agent: "Yo",  color: "#EC4899", typing: false, tags: ["reclamo", "urgente"] },
    { id: 3, name: "Miguel Salinas",    phone: "+51 999 123 456", last: "Necesito hablar con un humano por favor", time: "14:36", unread: 2, mode: "escalated", agent: "Sin asignar", color: "#3B82F6", typing: true, tags: ["reclamo"] },
    { id: 4, name: "Lorena Pinto",      phone: "+51 933 887 221", last: "¿Tienen pisco Quebranta en stock?",   time: "14:30", unread: 0, mode: "bot",       agent: "Bot", color: "#10B981", typing: false, tags: ["consulta"] },
    { id: 5, name: "Diego Castañeda",   phone: "+51 911 446 778", last: "Listo, ya hice la transferencia",     time: "14:22", unread: 0, mode: "human",     agent: "Yo",  color: "#8B5CF6", typing: false, tags: ["venta"] },
    { id: 6, name: "Patricia Solano",   phone: "+51 922 558 113", last: "¿Aceptan Yape?",                       time: "12:51", unread: 0, mode: "closed",    agent: "Yo",  color: "#06B6D4", typing: false, tags: [] },
    { id: 7, name: "Luis Fernández",    phone: "+51 967 442 880", last: "Perfecto, muchas gracias 🙏",          time: "11:33", unread: 0, mode: "closed",    agent: "Bot", color: "#84CC16", typing: false, tags: ["cliente"] },
    { id: 8, name: "Jorge Mendoza",     phone: "+51 944 221 109", last: "Quiero el catálogo de vinos por favor", time: "ayer", unread: 0, mode: "bot",       agent: "Bot", color: "#F59E0B", typing: false, tags: ["nuevo"] },
  ];

  const filtered = tab === "mine"     ? convs.filter(c => c.agent === "Yo")
                 : tab === "unassigned" ? convs.filter(c => c.agent === "Sin asignar")
                 : tab === "all"      ? convs
                 : tab === "closed"   ? convs.filter(c => c.mode === "closed") : convs;

  const active = convs.find(c => c.id === selectedId) || convs[0];

  return (
    <div style={{ display: "grid", gridTemplateRows: "auto 1fr", height: "100%" }}>
      <Breadcrumbs actions={
        <>
          <button className="btn btn--secondary btn--sm"><Icon name="bell" size={13} /> Notificaciones</button>
          <button className="btn btn--secondary btn--sm"><Icon name="filter" size={13} /> Filtros</button>
        </>
      } />

      <div style={{ display: "grid", gridTemplateColumns: "320px 1fr 320px", minHeight: 0, background: "white" }}>
        {/* COLUMN 1 — conversation list */}
        <div style={{ borderRight: "1px solid var(--border)", display: "flex", flexDirection: "column", minHeight: 0 }}>
          {/* search + tabs */}
          <div style={{ padding: 12, borderBottom: "1px solid var(--border-subtle)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 10px", borderRadius: 8, background: "var(--bg-surface-2)", marginBottom: 10 }}>
              <Icon name="search" size={13} style={{ color: "var(--fg-tertiary)" }} />
              <input placeholder="Buscar conversación…" style={{ border: "none", outline: "none", background: "transparent", fontSize: 13, width: "100%" }} />
            </div>
            <div style={{ display: "flex", gap: 2, padding: 2, background: "var(--bg-surface-2)", borderRadius: 7 }}>
              {[
                { id: "mine", label: "Mías", n: convs.filter(c => c.agent === "Yo").length },
                { id: "unassigned", label: "Sin asignar", n: convs.filter(c => c.agent === "Sin asignar").length },
                { id: "all", label: "Todas", n: convs.length },
                { id: "closed", label: "Cerradas", n: convs.filter(c => c.mode === "closed").length },
              ].map(t => (
                <button key={t.id} onClick={() => setTab(t.id)} className="btn btn--sm" style={{ flex: 1, background: tab === t.id ? "white" : "transparent", color: tab === t.id ? "var(--fg-primary)" : "var(--fg-tertiary)", boxShadow: tab === t.id ? "var(--shadow-xs)" : "none", padding: "3px 8px", fontSize: 11.5, fontWeight: tab === t.id ? 600 : 400 }}>
                  {t.label} <span style={{ color: t.n > 0 && tab !== t.id ? "var(--brand)" : "inherit", marginLeft: 2 }}>{t.n}</span>
                </button>
              ))}
            </div>
          </div>

          {/* list */}
          <div style={{ flex: 1, overflowY: "auto" }}>
            {filtered.map(c => (
              <div key={c.id} onClick={() => setSelectedId(c.id)} style={{ display: "flex", gap: 10, padding: "10px 12px", borderBottom: "1px solid var(--border-subtle)", cursor: "pointer", background: selectedId === c.id ? "var(--brand-soft)" : "white", borderLeft: selectedId === c.id ? "3px solid var(--brand)" : "3px solid transparent" }}>
                <div style={{ position: "relative", flexShrink: 0 }}>
                  <div className="av av--md" style={{ background: c.color, width: 38, height: 38, fontSize: 13 }}>{initials(c.name)}</div>
                  {c.mode === "bot" && <div style={{ position: "absolute", bottom: -2, right: -2, width: 16, height: 16, borderRadius: "50%", background: "white", border: "2px solid white", display: "grid", placeItems: "center" }}><Icon name="bot" size={9} color="var(--brand)" /></div>}
                  {c.mode === "human" && <div style={{ position: "absolute", bottom: -2, right: -2, width: 16, height: 16, borderRadius: "50%", background: "var(--info)", border: "2px solid white", display: "grid", placeItems: "center" }}><Icon name="user" size={9} color="white" /></div>}
                  {c.mode === "escalated" && <div style={{ position: "absolute", bottom: -2, right: -2, width: 16, height: 16, borderRadius: "50%", background: "var(--warning)", border: "2px solid white", display: "grid", placeItems: "center" }}><Icon name="alert-triangle" size={9} color="white" /></div>}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                    <div className="truncate" style={{ fontSize: 13, fontWeight: c.unread > 0 ? 600 : 500, flex: 1 }}>{c.name}</div>
                    <div style={{ fontSize: 11, color: c.unread > 0 ? "var(--brand)" : "var(--fg-muted)", fontFamily: "var(--font-mono)", flexShrink: 0 }}>{c.time}</div>
                  </div>
                  <div className="truncate t-xs" style={{ color: c.unread > 0 ? "var(--fg-primary)" : "var(--fg-tertiary)", marginTop: 2, fontWeight: c.unread > 0 ? 500 : 400 }}>
                    {c.typing ? <span style={{ color: "var(--brand)", fontStyle: "italic" }}>escribiendo…</span> : c.last}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 4 }}>
                    {c.tags.slice(0, 2).map(t => <span key={t} className="tag" style={{ fontSize: 9.5, padding: "1px 5px" }}>{t}</span>)}
                    {c.unread > 0 && <span style={{ marginLeft: "auto", background: "var(--brand)", color: "white", borderRadius: 999, padding: "1px 6px", fontSize: 10, fontWeight: 600, fontFamily: "var(--font-mono)" }}>{c.unread}</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* COLUMN 2 — chat */}
        <div style={{ display: "flex", flexDirection: "column", minHeight: 0, background: "#ECE5DD" }}>
          {/* header */}
          <div style={{ padding: "10px 16px", background: "white", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 12 }}>
            <div className="av av--md" style={{ background: active.color }}>{initials(active.name)}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 600 }}>{active.name}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11.5, color: "var(--fg-tertiary)" }}>
                <span className="t-mono">{active.phone}</span>
                {active.mode === "human" && <span style={{ display: "inline-flex", alignItems: "center", gap: 3, color: "var(--info)" }}><Icon name="user" size={10} /> Atendiendo tú</span>}
                {active.mode === "bot" && <span style={{ display: "inline-flex", alignItems: "center", gap: 3, color: "var(--brand)" }}><Icon name="bot" size={10} /> Bot activo</span>}
                {active.mode === "escalated" && <span style={{ display: "inline-flex", alignItems: "center", gap: 3, color: "var(--warning)" }}><Icon name="alert-triangle" size={10} /> Escalada</span>}
              </div>
            </div>
            {active.mode === "bot" && <button className="btn btn--primary btn--sm"><Icon name="user" size={12} /> Tomar control</button>}
            {active.mode === "human" && <button className="btn btn--secondary btn--sm"><Icon name="bot" size={12} /> Devolver al bot</button>}
            {active.mode === "escalated" && <button className="btn btn--primary btn--sm"><Icon name="user-plus" size={12} /> Asignarme</button>}
            <button className="btn btn--secondary btn--sm"><Icon name="user-cog" size={12} /> Asignar</button>
            <button className="btn btn--secondary btn--sm"><Icon name="check" size={12} /> Cerrar</button>
            <button className="btn btn--ghost btn--icon"><Icon name="more-vertical" size={14} /></button>
          </div>

          {/* messages */}
          <div style={{ flex: 1, overflowY: "auto", padding: 20 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, maxWidth: 720, margin: "0 auto" }}>
              <div style={{ alignSelf: "center", padding: "4px 10px", background: "rgba(255,255,255,0.7)", borderRadius: 8, fontSize: 11, color: "var(--fg-secondary)" }}>Hoy</div>
              <ChatBubble side="in" time="14:13">Hola, mi pedido nunca llegó 😡</ChatBubble>
              <ChatBubble side="in" time="14:13">Lo pedí hace 3 días</ChatBubble>
              <ChatBubble side="out" bot time="14:13">Hola Ana, lamento muchísimo el inconveniente 🙏 Permíteme revisar tu pedido. ¿Podrías darme el número de orden?</ChatBubble>
              <ChatBubble side="in" time="14:14">#ORD-2847</ChatBubble>
              <ChatBubble side="out" bot time="14:14">Gracias. Veo que tu pedido #ORD-2847 fue despachado pero el courier marcó "destinatario no disponible". Voy a derivarte con un humano para coordinar reenvío 🚚</ChatBubble>
              <div style={{ alignSelf: "center", padding: "4px 10px", background: "var(--warning-soft)", borderRadius: 8, fontSize: 11, color: "var(--warning-fg)", marginTop: 4 }}>
                <Icon name="alert-triangle" size={11} style={{ marginRight: 4 }} /> Escalada · {active.agent === "Yo" ? "tomada por ti" : "esperando agente"}
              </div>
              {active.agent === "Yo" && (
                <>
                  <ChatBubble side="out" time="14:16">Hola Ana, soy María del equipo. Lamento mucho lo ocurrido. Voy a coordinar el reenvío con prioridad y te aviso en máximo 1 hora con la confirmación.</ChatBubble>
                  <ChatBubble side="in" time="14:17">Muchas gracias María, por favor que sea rápido 🙏</ChatBubble>
                </>
              )}
            </div>
          </div>

          {/* input */}
          <div style={{ padding: 12, background: "white", borderTop: "1px solid var(--border)" }}>
            {showCommands && (
              <div style={{ marginBottom: 8, background: "white", border: "1px solid var(--border)", borderRadius: 8, padding: 6, boxShadow: "var(--shadow-md)" }}>
                {[
                  { c: "/horario", desc: "Insertar horario de atención" },
                  { c: "/catalogo", desc: "Enviar catálogo PDF" },
                  { c: "/disculpa", desc: "Mensaje de disculpa por demora" },
                  { c: "/derivar", desc: "Devolver al bot" },
                ].map(s => (
                  <div key={s.c} onClick={() => { setMessage(s.c + " "); setShowCommands(false); }} style={{ padding: "6px 8px", borderRadius: 5, cursor: "pointer", fontSize: 12.5, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <code className="t-mono" style={{ color: "var(--brand)" }}>{s.c}</code>
                    <span className="t-muted">{s.desc}</span>
                  </div>
                ))}
              </div>
            )}
            <div style={{ display: "flex", alignItems: "flex-end", gap: 6, padding: 8, border: "1px solid var(--border)", borderRadius: 12, background: "var(--bg-surface-2)" }}>
              <button className="btn btn--ghost btn--icon"><Icon name="smile" size={16} /></button>
              <button className="btn btn--ghost btn--icon"><Icon name="paperclip" size={16} /></button>
              <button className="btn btn--ghost btn--icon" onClick={() => setShowCommands(!showCommands)}><Icon name="slash" size={16} /></button>
              <textarea
                value={message}
                onChange={e => setMessage(e.target.value)}
                placeholder="Escribe un mensaje… usa / para snippets"
                rows={1}
                style={{ flex: 1, border: "none", outline: "none", background: "transparent", resize: "none", fontSize: 13.5, padding: "5px 4px", maxHeight: 100, fontFamily: "var(--font-sans)" }}
              />
              <button className="btn btn--ghost btn--icon"><Icon name="mic" size={16} /></button>
              <button className="btn btn--primary btn--icon" style={{ width: 34, height: 34 }}><Icon name="send" size={16} /></button>
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 6, fontSize: 11, color: "var(--fg-tertiary)" }}>
              <span><Icon name="lightbulb" size={11} style={{ color: "var(--brand)", marginRight: 3 }} /> Sugerencia IA: "Voy a coordinar el reenvío y te confirmo en 1h"</span>
            </div>
          </div>
        </div>

        {/* COLUMN 3 — contact panel */}
        <div style={{ borderLeft: "1px solid var(--border)", display: "flex", flexDirection: "column", minHeight: 0, overflowY: "auto" }}>
          <div style={{ padding: 18, textAlign: "center", borderBottom: "1px solid var(--border-subtle)" }}>
            <div className="av av--xl" style={{ background: active.color, margin: "0 auto 10px", width: 64, height: 64, fontSize: 20 }}>{initials(active.name)}</div>
            <div style={{ fontSize: 15, fontWeight: 600 }}>{active.name}</div>
            <div className="t-xs t-mono t-muted">{active.phone}</div>
            <div style={{ display: "flex", gap: 6, justifyContent: "center", marginTop: 12 }}>
              <button className="btn btn--secondary btn--sm"><Icon name="phone" size={12} /></button>
              <button className="btn btn--secondary btn--sm"><Icon name="video" size={12} /></button>
              <button className="btn btn--secondary btn--sm"><Icon name="user" size={12} /> Perfil</button>
            </div>
          </div>

          <Section title="Tags">
            <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
              {active.tags.map(t => <span key={t} className="tag">{t} <Icon name="x" size={9} style={{ marginLeft: 2, cursor: "pointer" }} /></span>)}
              <button className="tag" style={{ borderStyle: "dashed", cursor: "pointer" }}><Icon name="plus" size={10} /> Tag</button>
            </div>
          </Section>

          <Section title="Información">
            <Row label="Email" value="ana.bermudez@gmail.com" />
            <Row label="Ciudad" value="Lima" />
            <Row label="Segmento" value="—" />
            <Row label="Última compra" value="ORD-2847 · S/ 142.00" />
            <Row label="Total gastado" value="S/ 487.00" mono />
          </Section>

          <Section title="Notas internas (2)">
            <div style={{ padding: 10, background: "#FEF6E0", border: "1px solid #FDE68A", borderRadius: 8, fontSize: 12 }}>
              Cliente recurrente, prefiere delivery en tarde.
              <div className="t-xs" style={{ color: "var(--warning-fg)", marginTop: 4, opacity: 0.7 }}>Renzo · hace 2 sem</div>
            </div>
            <button className="btn btn--ghost btn--sm" style={{ marginTop: 8 }}><Icon name="plus" size={11} /> Agregar nota</button>
          </Section>

          <Section title="Historial">
            <Row label="Conv. previas" value="6" />
            <Row label="Primera vez" value="12 mar 2026" />
            <button className="btn btn--ghost btn--sm" style={{ marginTop: 8, width: "100%" }}>Ver historial completo <Icon name="arrow-right" size={11} /></button>
          </Section>
        </div>
      </div>
    </div>
  );
};

const Section = ({ title, children }) => (
  <div style={{ padding: 16, borderBottom: "1px solid var(--border-subtle)" }}>
    <div className="t-xs t-muted" style={{ textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 500, marginBottom: 10 }}>{title}</div>
    {children}
  </div>
);

const Row = ({ label, value, mono }) => (
  <div style={{ display: "flex", justifyContent: "space-between", padding: "4px 0", fontSize: 12.5 }}>
    <span className="t-muted">{label}</span>
    <span style={{ fontFamily: mono ? "var(--font-mono)" : "var(--font-sans)", fontWeight: 500 }}>{value}</span>
  </div>
);

export { WorkerInbox }
