// @ts-nocheck
import React from 'react'
import { Icon } from '@/lib/icons'
import { useRouter } from '@/lib/router'

const AdminFlowEditor = () => {
  const { navigate } = useRouter();
  const [selected, setSelected] = React.useState("n2");
  const [pan, setPan] = React.useState({ x: 0, y: 0 });
  const [dragging, setDragging] = React.useState(null);
  const [nodes, setNodes] = React.useState([
    { id: "n1", type: "start",    x: 40,  y: 200, label: "Inicio · primer mensaje" },
    { id: "n2", type: "message",  x: 220, y: 120, label: "Bienvenida", body: "¡Hola {{nombre}}! 👋 Soy Carlitos, tu asistente de Bodegas Don Carlos. ¿En qué te puedo ayudar?" },
    { id: "n3", type: "question", x: 220, y: 290, label: "Menú principal", body: "1️⃣ Catálogo  2️⃣ Delivery  3️⃣ Hablar con humano" },
    { id: "n4", type: "condition",x: 460, y: 290, label: "¿Eligió opción?" },
    { id: "n5", type: "ai",       x: 700, y: 160, label: "Responder con IA", body: "Modelo: Gemini Flash · usa RAG" },
    { id: "n6", type: "handoff",  x: 700, y: 380, label: "Derivar a humano" },
    { id: "n7", type: "end",      x: 940, y: 270, label: "Fin" },
  ]);
  const edges = [
    { from: "n1", to: "n2" },
    { from: "n2", to: "n3" },
    { from: "n3", to: "n4" },
    { from: "n4", to: "n5", label: "1 ó 2" },
    { from: "n4", to: "n6", label: "3 / agente" },
    { from: "n5", to: "n7" },
    { from: "n6", to: "n7" },
  ];

  const blockTypes = [
    { type: "message",   label: "Mensaje",         icon: "message-square", color: "var(--brand)" },
    { type: "question",  label: "Pregunta",         icon: "help-circle",    color: "var(--info)" },
    { type: "condition", label: "Condición",        icon: "git-fork",       color: "var(--warning)" },
    { type: "ai",        label: "Llamar IA",        icon: "sparkles",       color: "var(--brand)" },
    { type: "wait",      label: "Esperar input",    icon: "hourglass",      color: "var(--fg-tertiary)" },
    { type: "variable",  label: "Guardar variable", icon: "database",       color: "var(--success)" },
    { type: "handoff",   label: "Derivar a humano", icon: "user",           color: "var(--info)" },
    { type: "delay",     label: "Esperar X tiempo", icon: "clock",          color: "var(--fg-tertiary)" },
    { type: "campaign",  label: "Enviar a campaña", icon: "megaphone",      color: "var(--brand)" },
    { type: "http",      label: "Llamar API",       icon: "link",           color: "var(--success)" },
  ];

  const onMouseDown = (e, id) => {
    if (e.target.closest("button") || e.target.closest("input")) return;
    setSelected(id);
    const node = nodes.find(n => n.id === id);
    setDragging({ id, ox: e.clientX - node.x, oy: e.clientY - node.y });
  };
  React.useEffect(() => {
    if (!dragging) return;
    const onMove = e => {
      setNodes(ns => ns.map(n => n.id === dragging.id ? { ...n, x: e.clientX - dragging.ox, y: e.clientY - dragging.oy } : n));
    };
    const onUp = () => setDragging(null);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => { window.removeEventListener("mousemove", onMove); window.removeEventListener("mouseup", onUp); };
  }, [dragging]);

  const node = nodes.find(n => n.id === selected);

  return (
    <div style={{ display: "grid", gridTemplateRows: "auto auto 1fr", height: "100%" }}>
      <Breadcrumbs actions={
        <>
          <button className="btn btn--ghost btn--sm" onClick={() => navigate("/admin/flows")}><Icon name="arrow-left" size={13} /> Volver</button>
          <button className="btn btn--secondary btn--sm"><Icon name="history" size={13} /> Historial</button>
          <button className="btn btn--secondary btn--sm"><Icon name="play" size={13} /> Vista previa</button>
          <button className="btn btn--secondary btn--sm"><Icon name="save" size={13} /> Guardar borrador</button>
          <button className="btn btn--primary btn--sm"><Icon name="rocket" size={13} /> Publicar</button>
        </>
      } />

      {/* Sub-toolbar */}
      <div style={{ padding: "8px 24px", background: "white", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 12 }}>
        <input defaultValue="Bienvenida v3.2" style={{ border: "1px solid transparent", padding: "4px 10px", borderRadius: 6, fontSize: 15, fontWeight: 600, background: "transparent" }} />
        <span className="badge badge--neutral"><Icon name="edit-3" size={10} /> Borrador · cambios sin guardar</span>
        <span className="t-xs t-muted">v3.2 · editado hace 2 min</span>
        <div style={{ marginLeft: "auto", display: "flex", gap: 4, alignItems: "center" }}>
          <button className="btn btn--ghost btn--icon" title="Deshacer"><Icon name="undo-2" size={14} /></button>
          <button className="btn btn--ghost btn--icon" title="Rehacer"><Icon name="redo-2" size={14} /></button>
          <span style={{ width: 1, height: 18, background: "var(--border)", margin: "0 4px" }}></span>
          <button className="btn btn--ghost btn--icon" title="Zoom out"><Icon name="minus" size={14} /></button>
          <span className="t-mono" style={{ fontSize: 12, color: "var(--fg-tertiary)", minWidth: 36, textAlign: "center" }}>100%</span>
          <button className="btn btn--ghost btn--icon" title="Zoom in"><Icon name="plus" size={14} /></button>
          <button className="btn btn--ghost btn--icon" title="Encajar"><Icon name="maximize-2" size={14} /></button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "220px 1fr 300px", minHeight: 0 }}>
        {/* LEFT: block palette */}
        <div style={{ background: "var(--bg-surface)", borderRight: "1px solid var(--border)", overflowY: "auto", padding: 12 }}>
          <div className="t-xs t-muted" style={{ textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 500, marginBottom: 8 }}>Bloques · arrastra</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {blockTypes.map(b => (
              <div key={b.type} draggable style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", border: "1px solid var(--border)", borderRadius: 8, background: "white", cursor: "grab", fontSize: 13 }}>
                <div style={{ width: 24, height: 24, borderRadius: 6, background: "var(--bg-surface-2)", color: b.color, display: "grid", placeItems: "center" }}>
                  <Icon name={b.icon} size={13} />
                </div>
                {b.label}
              </div>
            ))}
          </div>
          <div style={{ marginTop: 16, padding: 12, background: "var(--bg-surface-2)", borderRadius: 8, fontSize: 11.5, color: "var(--fg-secondary)" }}>
            <Icon name="info" size={12} style={{ color: "var(--info)" }} /> <strong>Tip:</strong> arrastra al canvas o haz doble click sobre un bloque para añadirlo.
          </div>
        </div>

        {/* CENTER: canvas */}
        <div style={{ background: "#FAFAFB", backgroundImage: "radial-gradient(circle, var(--border) 1px, transparent 1px)", backgroundSize: "20px 20px", position: "relative", overflow: "hidden" }}>
          <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
            <defs>
              <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 8 3.5, 0 7" fill="var(--border-strong)" />
              </marker>
            </defs>
            {edges.map((e, i) => {
              const from = nodes.find(n => n.id === e.from);
              const to = nodes.find(n => n.id === e.to);
              if (!from || !to) return null;
              const x1 = from.x + 200, y1 = from.y + 30;
              const x2 = to.x, y2 = to.y + 30;
              const mx = (x1 + x2) / 2;
              const d = `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
              return (
                <g key={i}>
                  <path d={d} fill="none" stroke="var(--border-strong)" strokeWidth="2" markerEnd="url(#arrowhead)" />
                  {e.label && <text x={mx} y={(y1 + y2) / 2 - 6} fontSize="10" fill="var(--fg-secondary)" textAnchor="middle" fontFamily="var(--font-mono)" style={{ background: "white" }}>{e.label}</text>}
                </g>
              );
            })}
          </svg>

          {/* Nodes */}
          {nodes.map(n => <FlowNode key={n.id} node={n} selected={selected === n.id} onDown={onMouseDown} />)}

          {/* Mini toolbar */}
          <div style={{ position: "absolute", bottom: 12, left: 12, display: "flex", gap: 4, padding: 4, background: "white", border: "1px solid var(--border)", borderRadius: 8, boxShadow: "var(--shadow-sm)" }}>
            <button className="btn btn--ghost btn--sm" title="Auto-layout"><Icon name="layout" size={13} /></button>
            <button className="btn btn--ghost btn--sm" title="Encajar a pantalla"><Icon name="maximize-2" size={13} /></button>
            <button className="btn btn--ghost btn--sm" title="Centrar"><Icon name="locate-fixed" size={13} /></button>
          </div>

          {/* Stats */}
          <div style={{ position: "absolute", bottom: 12, right: 12, padding: "6px 12px", background: "white", border: "1px solid var(--border)", borderRadius: 8, fontSize: 11, color: "var(--fg-tertiary)", display: "flex", gap: 12, fontFamily: "var(--font-mono)" }}>
            <span>{nodes.length} bloques</span>
            <span>{edges.length} conexiones</span>
          </div>
        </div>

        {/* RIGHT: properties panel */}
        <div style={{ background: "white", borderLeft: "1px solid var(--border)", overflowY: "auto" }}>
          {node ? <NodeProperties node={node} /> : (
            <div className="empty" style={{ padding: 32 }}>
              <Icon name="mouse-pointer-2" size={20} />
              <div className="t-sm">Selecciona un bloque para ver sus propiedades</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const FlowNode = ({ node, selected, onDown }) => {
  const meta = ({
    start:     { icon: "play",           color: "var(--success)",  label: "Inicio" },
    message:   { icon: "message-square", color: "var(--brand)",    label: "Mensaje" },
    question:  { icon: "help-circle",    color: "var(--info)",     label: "Pregunta" },
    condition: { icon: "git-fork",       color: "var(--warning)",  label: "Condición" },
    ai:        { icon: "sparkles",       color: "var(--brand)",    label: "Llamar IA" },
    handoff:   { icon: "user",           color: "var(--info)",     label: "Derivar" },
    end:       { icon: "flag",           color: "var(--danger)",   label: "Fin" },
  })[node.type] || { icon: "box", color: "var(--fg-tertiary)", label: node.type };

  return (
    <div
      onMouseDown={e => onDown(e, node.id)}
      style={{
        position: "absolute",
        left: node.x, top: node.y,
        width: 200,
        background: "white",
        border: selected ? "2px solid var(--brand)" : "1px solid var(--border)",
        borderRadius: 10,
        boxShadow: selected ? "0 6px 24px rgba(255,107,26,0.18)" : "var(--shadow-sm)",
        cursor: "grab",
        userSelect: "none",
        overflow: "hidden",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 10px", background: "var(--bg-surface-2)", borderBottom: "1px solid var(--border-subtle)" }}>
        <div style={{ width: 22, height: 22, borderRadius: 5, background: "white", color: meta.color, display: "grid", placeItems: "center", flexShrink: 0 }}>
          <Icon name={meta.icon} size={12} />
        </div>
        <span style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.04em", color: "var(--fg-tertiary)" }}>{meta.label}</span>
        <span style={{ marginLeft: "auto", fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--fg-muted)" }}>{node.id}</span>
      </div>
      <div style={{ padding: 10 }}>
        <div style={{ fontSize: 12.5, fontWeight: 500, marginBottom: node.body ? 4 : 0, lineHeight: 1.3 }}>{node.label}</div>
        {node.body && <div className="t-xs t-muted" style={{ display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden", lineHeight: 1.4 }}>{node.body}</div>}
      </div>
      {/* connection dots */}
      <div style={{ position: "absolute", left: -5, top: 26, width: 10, height: 10, borderRadius: "50%", background: "white", border: "2px solid var(--border-strong)" }}></div>
      <div style={{ position: "absolute", right: -5, top: 26, width: 10, height: 10, borderRadius: "50%", background: "white", border: "2px solid var(--brand)" }}></div>
    </div>
  );
};

const NodeProperties = ({ node }) => (
  <div>
    <div style={{ padding: "14px 16px", borderBottom: "1px solid var(--border-subtle)" }}>
      <div className="t-xs t-muted" style={{ textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 500 }}>Propiedades · {node.id}</div>
      <div style={{ fontSize: 15, fontWeight: 600, marginTop: 2 }}>{node.label}</div>
    </div>
    <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 14 }}>
      <div className="field">
        <label className="field__label">Tipo de bloque</label>
        <select className="input" defaultValue={node.type}>
          <option value="message">Mensaje</option>
          <option value="question">Pregunta</option>
          <option value="ai">Llamar IA</option>
          <option value="condition">Condición</option>
          <option value="handoff">Derivar a humano</option>
        </select>
      </div>
      <div className="field">
        <label className="field__label">Etiqueta interna</label>
        <input className="input" defaultValue={node.label} />
      </div>
      {node.body && (
        <div className="field">
          <label className="field__label">Contenido</label>
          <textarea className="input" rows={4} defaultValue={node.body} style={{ fontFamily: "var(--font-mono)", fontSize: 12 }} />
        </div>
      )}
      {node.type === "ai" && (
        <>
          <div className="field">
            <label className="field__label">Modelo</label>
            <select className="input"><option>Gemini Flash</option><option>Gemini 2.5 Pro</option></select>
          </div>
          <div className="field">
            <label className="field__label">Usar RAG</label>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div className="switch is-on"></div>
              <span className="t-sm t-muted">Buscar en base de conocimiento antes de responder</span>
            </div>
          </div>
        </>
      )}
      <div className="field">
        <label className="field__label">Guardar respuesta en variable</label>
        <input className="input t-mono" placeholder="ej: opcion_menu" />
      </div>
      <hr className="hr" />
      <div style={{ display: "flex", gap: 6 }}>
        <button className="btn btn--secondary btn--sm" style={{ flex: 1 }}><Icon name="copy" size={12} /> Duplicar</button>
        <button className="btn btn--danger-outline btn--sm" style={{ flex: 1 }}><Icon name="trash-2" size={12} /> Eliminar</button>
      </div>
    </div>
  </div>
);

export { AdminFlowEditor }
