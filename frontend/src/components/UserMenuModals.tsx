// @ts-nocheck
import React from 'react'
import { Icon } from '@/lib/icons'
import { useRouter } from '@/lib/router'


// ---------- Notifications drawer ----------
const NotificationsDrawer = ({ onClose }) => {
  const [items, setItems] = React.useState([
    { id: 1, icon: "alert-triangle", color: "var(--warning)", title: "Sesión WhatsApp expira en 4 días", desc: "Vuelve a escanear el QR para evitar interrupciones.", time: "hace 12 min", read: false, action: { label: "Revisar", path: "/admin/whatsapp" } },
    { id: 2, icon: "megaphone", color: "var(--brand)", title: "Campaña 'Vinos Reserva 2026' completada", desc: "856 enviados · 99.4% entregados · 142 respondieron.", time: "hace 1 h", read: false, action: { label: "Ver reporte", path: "/admin/campaigns/2" } },
    { id: 3, icon: "user-plus", color: "var(--info)", title: "Camila Soto aceptó la invitación", desc: "Nuevo trabajador en tu equipo.", time: "hace 3 h", read: false },
    { id: 4, icon: "check-circle-2", color: "var(--success)", title: "Backup diario completado", desc: "14 GB · sin errores.", time: "hace 5 h", read: true },
    { id: 5, icon: "file-text", color: "var(--brand)", title: "Catálogo 2026.pdf indexado", desc: "142 chunks añadidos al RAG.", time: "ayer", read: true },
  ]);
  const unread = items.filter(i => !i.read).length;
  const markAll = () => setItems(its => its.map(i => ({ ...i, read: true })));
  const markOne = id => setItems(its => its.map(i => i.id === id ? { ...i, read: true } : i));

  return (
    <>
      <div className="drawer__overlay" onClick={onClose}></div>
      <div className="drawer">
        <div style={{ padding: "16px 18px", borderBottom: "1px solid var(--border-subtle)", display: "flex", alignItems: "center", gap: 10 }}>
          <Icon name="bell" size={18} style={{ color: "var(--brand)" }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 600 }}>Notificaciones</div>
            <div className="t-xs t-muted">{unread > 0 ? `${unread} sin leer` : "Todo al día"}</div>
          </div>
          <button className="btn btn--ghost btn--sm" onClick={markAll} disabled={unread === 0}>Marcar todo como leído</button>
          <button className="btn btn--ghost btn--icon" onClick={onClose}><Icon name="x" size={16} /></button>
        </div>
        <div style={{ flex: 1, overflowY: "auto" }}>
          {items.length === 0 ? (
            <div className="empty" style={{ padding: 48 }}>
              <Icon name="bell-off" size={28} />
              <div className="empty__title">Nada por aquí</div>
            </div>
          ) : items.map(n => (
            <div key={n.id} onClick={() => markOne(n.id)} style={{ display: "flex", gap: 12, padding: 14, borderBottom: "1px solid var(--border-subtle)", cursor: "pointer", background: n.read ? "white" : "var(--brand-soft)" }}>
              <div style={{ width: 34, height: 34, borderRadius: 8, background: "white", color: n.color, display: "grid", placeItems: "center", flexShrink: 0, border: "1px solid var(--border)" }}>
                <Icon name={n.icon} size={15} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13.5, fontWeight: n.read ? 500 : 600, display: "flex", alignItems: "center", gap: 6 }}>
                  {!n.read && <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--brand)", flexShrink: 0 }}></span>}
                  {n.title}
                </div>
                <div className="t-xs t-muted" style={{ marginTop: 2 }}>{n.desc}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 6 }}>
                  <span className="t-xs t-muted">{n.time}</span>
                  {n.action && <button className="btn btn--secondary btn--sm" onClick={e => { e.stopPropagation(); }}>{n.action.label}</button>}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ padding: 12, borderTop: "1px solid var(--border-subtle)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <button className="btn btn--ghost btn--sm"><Icon name="settings" size={12} /> Preferencias</button>
          <button className="btn btn--ghost btn--sm">Ver todas <Icon name="arrow-right" size={12} /></button>
        </div>
      </div>
    </>
  );
};

// ---------- Help drawer ----------
const HelpDrawer = ({ onClose }) => (
  <>
    <div className="drawer__overlay" onClick={onClose}></div>
    <div className="drawer">
      <div style={{ padding: "16px 18px", borderBottom: "1px solid var(--border-subtle)", display: "flex", alignItems: "center", gap: 10 }}>
        <Icon name="life-buoy" size={18} style={{ color: "var(--brand)" }} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 15, fontWeight: 600 }}>Ayuda y soporte</div>
          <div className="t-xs t-muted">¿Cómo te podemos ayudar?</div>
        </div>
        <button className="btn btn--ghost btn--icon" onClick={onClose}><Icon name="x" size={16} /></button>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: 18, display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", borderRadius: 8, background: "var(--bg-surface-2)" }}>
          <Icon name="search" size={13} style={{ color: "var(--fg-tertiary)" }} />
          <input placeholder="Buscar en la documentación…" style={{ border: "none", outline: "none", background: "transparent", fontSize: 13, width: "100%" }} />
        </div>

        <div className="t-xs t-muted" style={{ textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 500 }}>Inicio rápido</div>
        {[
          { icon: "qr-code", title: "Cómo conectar WhatsApp", desc: "Guía paso a paso con el QR", time: "3 min" },
          { icon: "bot", title: "Configurar la personalidad del bot", desc: "Tono, idioma e identidad", time: "5 min" },
          { icon: "book-open", title: "Subir documentos al RAG", desc: "PDF, FAQ, URLs", time: "4 min" },
          { icon: "megaphone", title: "Lanzar tu primera campaña", desc: "Wizard de 4 pasos", time: "7 min" },
        ].map((a, i) => (
          <button key={i} style={{ display: "flex", gap: 12, padding: 12, border: "1px solid var(--border)", borderRadius: 10, textAlign: "left", background: "white", cursor: "pointer" }}>
            <div style={{ width: 32, height: 32, borderRadius: 7, background: "var(--brand-soft)", color: "var(--brand-active)", display: "grid", placeItems: "center", flexShrink: 0 }}>
              <Icon name={a.icon} size={15} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 500 }}>{a.title}</div>
              <div className="t-xs t-muted">{a.desc} · <span className="t-mono">{a.time}</span></div>
            </div>
            <Icon name="arrow-right" size={14} style={{ color: "var(--fg-tertiary)" }} />
          </button>
        ))}

        <div className="t-xs t-muted" style={{ textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 500, marginTop: 8 }}>Contactar soporte</div>
        <div className="card" style={{ padding: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
            <Icon name="message-circle" size={16} style={{ color: "var(--brand)" }} />
            <div style={{ fontSize: 13, fontWeight: 600 }}>Chat en vivo</div>
            <span className="badge badge--success" style={{ marginLeft: "auto" }}><span className="dot"></span> En línea</span>
          </div>
          <div className="t-xs t-muted" style={{ marginBottom: 10 }}>Tiempo de respuesta promedio: 4 minutos · Lun-Sáb 8am-8pm</div>
          <button className="btn btn--primary btn--sm btn--block"><Icon name="message-square" size={13} /> Iniciar conversación</button>
        </div>
        <div className="card" style={{ padding: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
            <Icon name="mail" size={16} style={{ color: "var(--info)" }} />
            <div style={{ fontSize: 13, fontWeight: 600 }}>Email</div>
          </div>
          <div className="t-xs t-mono t-muted">soporte@quipu.io</div>
        </div>

        <div style={{ padding: 12, background: "var(--bg-surface-2)", borderRadius: 10, fontSize: 11.5, color: "var(--fg-tertiary)" }}>
          <Icon name="info" size={11} style={{ marginRight: 4 }} /> Versión 0.4.1 · Build #2026.05.28
        </div>
      </div>
    </div>
  </>
);

// ---------- Keyboard shortcuts modal ----------
const ShortcutsModal = ({ onClose }) => {
  const groups = [
    { title: "Navegación general", items: [
      { keys: ["⌘", "K"], label: "Abrir buscador global" },
      { keys: ["G", "D"], label: "Ir al Dashboard" },
      { keys: ["G", "I"], label: "Ir a Bandeja / Conversaciones" },
      { keys: ["G", "C"], label: "Ir a Contactos" },
      { keys: ["G", "F"], label: "Ir a Flujos" },
      { keys: ["?"], label: "Ver esta ayuda" },
    ] },
    { title: "Conversaciones", items: [
      { keys: ["E"], label: "Cerrar conversación abierta" },
      { keys: ["A"], label: "Asignar conversación" },
      { keys: ["T"], label: "Tomar control / devolver al bot" },
      { keys: ["/"], label: "Insertar snippet rápido" },
      { keys: ["↑", "↓"], label: "Navegar entre conversaciones" },
    ] },
    { title: "Edición", items: [
      { keys: ["⌘", "S"], label: "Guardar borrador" },
      { keys: ["⌘", "Z"], label: "Deshacer" },
      { keys: ["⌘", "⇧", "Z"], label: "Rehacer" },
      { keys: ["Esc"], label: "Cerrar diálogo" },
    ] },
  ];
  React.useEffect(() => {
    const onKey = e => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <>
      <div className="modal__overlay" onClick={onClose}></div>
      <div className="modal modal--lg" style={{ position: "fixed", top: "50%", left: "50%", transform: "translate(-50%, -50%)", zIndex: 81 }}>
        <div className="modal__head">
          <Icon name="keyboard" size={18} style={{ color: "var(--brand)" }} />
          <div className="modal__title">Atajos de teclado</div>
          <button className="modal__close" onClick={onClose}><Icon name="x" size={16} /></button>
        </div>
        <div className="modal__body" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          {groups.map(g => (
            <div key={g.title}>
              <div className="t-xs t-muted" style={{ textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 500, marginBottom: 8 }}>{g.title}</div>
              {g.items.map((it, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0", fontSize: 13 }}>
                  <span>{it.label}</span>
                  <div style={{ display: "flex", gap: 3 }}>
                    {it.keys.map((k, j) => (
                      <kbd key={j} style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--fg-primary)", padding: "2px 6px", borderRadius: 4, background: "var(--bg-surface-2)", border: "1px solid var(--border)", borderBottomWidth: 2, minWidth: 18, textAlign: "center" }}>{k}</kbd>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="modal__foot">
          <span className="t-xs t-muted" style={{ marginRight: "auto" }}>Presiona <kbd style={{ fontFamily: "var(--font-mono)", fontSize: 10, padding: "1px 5px", border: "1px solid var(--border)", borderRadius: 3 }}>Esc</kbd> para cerrar</span>
          <button className="btn btn--primary" onClick={onClose}>Entendido</button>
        </div>
      </div>
    </>
  );
};

// ---------- Language menu (small popover) ----------
const LanguageModal = ({ onClose, current, onSelect }) => {
  const langs = [
    { id: "es-PE", label: "Español (Perú)", flag: "🇵🇪" },
    { id: "es", label: "Español neutro", flag: "🌎" },
    { id: "en", label: "English", flag: "🇺🇸" },
    { id: "pt-BR", label: "Português (Brasil)", flag: "🇧🇷" },
  ];
  return (
    <>
      <div className="modal__overlay" onClick={onClose}></div>
      <div className="modal" style={{ position: "fixed", top: "50%", left: "50%", transform: "translate(-50%, -50%)", zIndex: 81, maxWidth: 380 }}>
        <div className="modal__head">
          <Icon name="languages" size={18} style={{ color: "var(--brand)" }} />
          <div className="modal__title">Idioma de la interfaz</div>
          <button className="modal__close" onClick={onClose}><Icon name="x" size={16} /></button>
        </div>
        <div className="modal__body" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {langs.map(l => (
            <button key={l.id} onClick={() => { onSelect(l.id); onClose(); }} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", borderRadius: 8, textAlign: "left", background: current === l.id ? "var(--brand-soft)" : "white", border: "1px solid " + (current === l.id ? "var(--brand-soft-2)" : "var(--border)"), cursor: "pointer" }}>
              <span style={{ fontSize: 20 }}>{l.flag}</span>
              <span style={{ fontSize: 14, fontWeight: 500, flex: 1 }}>{l.label}</span>
              {current === l.id && <Icon name="check" size={14} style={{ color: "var(--brand)" }} />}
            </button>
          ))}
        </div>
      </div>
    </>
  );
};

export { HelpDrawer, LanguageModal, NotificationsDrawer, ShortcutsModal }
