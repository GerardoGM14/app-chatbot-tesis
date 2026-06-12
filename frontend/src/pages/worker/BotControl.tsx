// @ts-nocheck
import React from 'react'
import { Icon } from '@/lib/icons'
import { useRouter } from '@/lib/router'

const WorkerBotControl = () => {
  const [botOn, setBotOn] = React.useState(true);
  const [reason, setReason] = React.useState("");
  const [showReasonInput, setShowReasonInput] = React.useState(false);

  const toggleBot = () => {
    if (botOn) {
      setShowReasonInput(true);
    } else {
      setBotOn(true);
      setReason("");
    }
  };

  const confirmOff = () => {
    setBotOn(false);
    setShowReasonInput(false);
  };

  const log = [
    { ts: "14:22", who: "María López",   action: botOn ? "Activó el bot" : "Encendió el bot", reason: "Inicio de turno", icon: "power", color: "var(--success)" },
    { ts: "Ayer 22:15", who: "Renzo Vega",   action: "Desactivó el bot", reason: "Fin de jornada · cierre del día", icon: "power-off", color: "var(--danger)" },
    { ts: "Ayer 08:00", who: "María López",   action: "Activó el bot",    reason: "Inicio de jornada", icon: "power", color: "var(--success)" },
    { ts: "Hace 2 días", who: "Renzo Vega",  action: "Desactivó el bot", reason: "Mantenimiento de catálogo", icon: "power-off", color: "var(--danger)" },
  ];

  return (
    <div className="page">
      <Breadcrumbs />
      <div className="page__body">
        <div className="page__head">
          <div>
            <div className="ttl">Control del bot</div>
            <div className="sub">Enciende o apaga la atención automatizada del bot · todas las acciones quedan registradas</div>
          </div>
        </div>

        {/* Big toggle */}
        <div className="card" style={{ padding: 36 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <div style={{ width: 96, height: 96, borderRadius: "50%", background: botOn ? "var(--success-soft)" : "var(--danger-soft)", color: botOn ? "var(--success)" : "var(--danger)", display: "grid", placeItems: "center", border: botOn ? "4px solid #BBF7D0" : "4px solid #FCA5A5", flexShrink: 0 }}>
              <Icon name={botOn ? "bot" : "power-off"} size={40} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 28, fontWeight: 600, letterSpacing: "-0.01em", marginBottom: 4 }}>Bot {botOn ? "activo" : "desactivado"}</div>
              <div className="t-sm t-muted">
                {botOn
                  ? "El bot está respondiendo automáticamente. Los mensajes nuevos serán atendidos por Carlitos."
                  : "El bot NO está respondiendo. Todos los mensajes nuevos quedarán en cola y deberán ser atendidos manualmente."}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 12, fontSize: 12 }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--fg-tertiary)" }}>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--success)" }}></span>
                  Sesión WhatsApp · Activa
                </span>
                <span style={{ color: "var(--fg-tertiary)" }}>
                  <Icon name="phone" size={11} style={{ marginRight: 4 }} /> +51 987 000 111
                </span>
                <span style={{ color: "var(--fg-tertiary)" }}>
                  <Icon name="clock" size={11} style={{ marginRight: 4 }} /> Cambiado hace 8 min por ti
                </span>
              </div>
            </div>
            <button onClick={toggleBot} className={"btn " + (botOn ? "btn--danger-outline" : "btn--primary") + " btn--lg"} style={{ minWidth: 180, justifyContent: "center" }}>
              <Icon name={botOn ? "power-off" : "power"} size={16} />
              {botOn ? "Desactivar bot" : "Activar bot"}
            </button>
          </div>

          {showReasonInput && (
            <div style={{ marginTop: 20, padding: 16, background: "var(--bg-surface-2)", borderRadius: 10, border: "1px solid var(--border)" }}>
              <div style={{ fontSize: 13.5, fontWeight: 500, marginBottom: 8 }}>¿Por qué desactivas el bot?</div>
              <div className="t-xs t-muted" style={{ marginBottom: 10 }}>Esto queda registrado en la auditoría para que tu Admin sepa qué pasó.</div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
                {["Fin de jornada", "Mantenimiento", "Pruebas", "Sobrecarga de consultas", "Otro"].map(r => (
                  <button key={r} onClick={() => setReason(r)} className="btn btn--secondary btn--sm" style={{ background: reason === r ? "var(--brand-soft)" : "white", color: reason === r ? "var(--brand-active)" : "var(--fg-primary)", borderColor: reason === r ? "var(--brand-soft-2)" : "var(--border)" }}>{r}</button>
                ))}
              </div>
              <textarea className="input" rows={2} placeholder="Detalle adicional (opcional)…" />
              <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 10 }}>
                <button className="btn btn--ghost btn--sm" onClick={() => setShowReasonInput(false)}>Cancelar</button>
                <button className="btn btn--danger btn--sm" onClick={confirmOff} disabled={!reason}><Icon name="power-off" size={13} /> Confirmar desactivación</button>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid--3">
          <KPI label="Tiempo activo hoy" icon="clock" value="6h 18m" delta="vs ayer +12m" trend="up" foot="encendido desde 08:04" />
          <KPI label="Mensajes atendidos" icon="messages-square" value="284" delta="solo hoy" trend="flat" foot="78% por bot" />
          <KPI label="Cambios este mes" icon="repeat" value="14" delta="3 trabajadores" trend="flat" foot="auditoría completa" />
        </div>

        {/* Activity log */}
        <div className="card">
          <div className="card__head">
            <div>
              <div className="card__title">Historial de cambios</div>
              <div className="card__sub">Quién encendió/apagó el bot y por qué · últimas acciones</div>
            </div>
          </div>
          <div style={{ padding: 0 }}>
            {log.map((l, i) => (
              <div key={i} style={{ padding: 14, borderBottom: i < log.length - 1 ? "1px solid var(--border-subtle)" : "none", display: "flex", gap: 14, alignItems: "center" }}>
                <div style={{ width: 36, height: 36, borderRadius: 8, background: "var(--bg-surface-2)", color: l.color, display: "grid", placeItems: "center", flexShrink: 0 }}>
                  <Icon name={l.icon} size={16} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13.5 }}><strong>{l.who}</strong> · {l.action}</div>
                  <div className="t-xs t-muted">"{l.reason}"</div>
                </div>
                <div className="t-xs t-mono t-muted" style={{ flexShrink: 0 }}>{l.ts}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export { WorkerBotControl }
