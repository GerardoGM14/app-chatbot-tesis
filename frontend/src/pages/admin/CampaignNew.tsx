// @ts-nocheck
import React from 'react'
import { Icon } from '@/lib/icons'
import { useRouter } from '@/lib/router'

const AdminCampaignNew = () => {
  const { navigate } = useRouter();
  const [step, setStep] = React.useState(1);
  const [data, setData] = React.useState({
    name: "Promo Día del Padre",
    desc: "Mensaje promocional para clientes recurrentes",
    audience: "segment",
    segment: "Compradores recientes",
    mediaType: "text",
    message: "Hola {{nombre}} 👋\n\nQueremos celebrar el *Día del Padre* contigo. Hasta el *15 de junio* tenemos *15% de descuento* en piscos premium y vinos reserva.\n\nUsa el código *PAPA15* en tu próxima compra.\n\n¿Te muestro el catálogo? 🍷",
    schedule: "now",
    scheduleDate: "2026-06-14",
    scheduleTime: "10:00",
    delay: 5,
  });
  const set = (k, v) => setData(d => ({ ...d, [k]: v }));

  const steps = [
    { n: 1, label: "Datos básicos", icon: "info" },
    { n: 2, label: "Audiencia", icon: "users" },
    { n: 3, label: "Mensaje", icon: "message-square" },
    { n: 4, label: "Programación", icon: "calendar-clock" },
  ];

  return (
    <div className="page">
      <Breadcrumbs actions={
        <>
          <button className="btn btn--ghost btn--sm" onClick={() => navigate("/admin/campaigns")}>Cancelar</button>
          <button className="btn btn--secondary btn--sm"><Icon name="save" size={13} /> Guardar borrador</button>
        </>
      } />
      <div className="page__body">
        <div className="page__head">
          <div>
            <div className="ttl">Nueva campaña</div>
            <div className="sub">Sigue los 4 pasos para crear y programar tu envío masivo</div>
          </div>
        </div>

        {/* Stepper */}
        <div style={{ display: "flex", alignItems: "center", padding: "16px 18px", background: "white", border: "1px solid var(--border)", borderRadius: 12 }}>
          {steps.map((s, i) => (
            <React.Fragment key={s.n}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, flex: i < steps.length - 1 ? "none" : "0", cursor: s.n <= step ? "pointer" : "default" }} onClick={() => s.n <= step && setStep(s.n)}>
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: step >= s.n ? "var(--brand)" : "var(--bg-surface-2)", color: step >= s.n ? "white" : "var(--fg-tertiary)", display: "grid", placeItems: "center", fontSize: 12.5, fontWeight: 600, fontFamily: "var(--font-mono)" }}>
                  {step > s.n ? <Icon name="check" size={15} /> : s.n}
                </div>
                <div>
                  <div className="t-xs t-muted">Paso {s.n}</div>
                  <div style={{ fontSize: 13, fontWeight: step === s.n ? 600 : 500, color: step === s.n ? "var(--brand-active)" : "var(--fg-primary)" }}>{s.label}</div>
                </div>
              </div>
              {i < steps.length - 1 && <div style={{ flex: 1, height: 2, background: step > s.n ? "var(--brand)" : "var(--border)", margin: "0 18px" }}></div>}
            </React.Fragment>
          ))}
        </div>

        {/* Content */}
        {step === 1 && <StepBasics data={data} set={set} />}
        {step === 2 && <StepAudience data={data} set={set} />}
        {step === 3 && <StepMessage data={data} set={set} />}
        {step === 4 && <StepSchedule data={data} set={set} navigate={navigate} />}

        {/* Footer */}
        <div style={{ display: "flex", gap: 8, justifyContent: "space-between", padding: "12px 0" }}>
          <button className="btn btn--secondary" onClick={() => step > 1 ? setStep(step - 1) : navigate("/admin/campaigns")}>
            <Icon name="arrow-left" size={13} /> {step > 1 ? "Atrás" : "Cancelar"}
          </button>
          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn btn--ghost"><Icon name="eye" size={13} /> Vista previa</button>
            {step < 4
              ? <button className="btn btn--primary" onClick={() => setStep(step + 1)}>Siguiente <Icon name="arrow-right" size={13} /></button>
              : <button className="btn btn--primary" onClick={() => navigate("/admin/campaigns/1")}><Icon name="rocket" size={13} /> Lanzar campaña</button>
            }
          </div>
        </div>
      </div>
    </div>
  );
};

const StepBasics = ({ data, set }) => (
  <div className="grid" style={{ gridTemplateColumns: "1.4fr 1fr" }}>
    <div className="card">
      <div className="card__body" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div className="field">
          <label className="field__label">Nombre de la campaña <span style={{ color: "var(--danger)" }}>*</span></label>
          <input className="input input--lg" value={data.name} onChange={e => set("name", e.target.value)} placeholder="Ej: Promo Día del Padre" />
          <div className="field__hint">Solo lo verás tú internamente. Los contactos no lo ven.</div>
        </div>
        <div className="field">
          <label className="field__label">Descripción (opcional)</label>
          <textarea className="input" rows={3} value={data.desc} onChange={e => set("desc", e.target.value)} />
        </div>
        <div className="field">
          <label className="field__label">Etiquetas</label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            <span className="tag">promoción</span>
            <span className="tag">junio-2026</span>
            <button className="tag" style={{ borderStyle: "dashed", cursor: "pointer" }}><Icon name="plus" size={10} /> Agregar</button>
          </div>
        </div>
        <div className="field">
          <label className="field__label">Objetivo</label>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
            {[
              { id: "promo", label: "Promoción", icon: "percent" },
              { id: "info", label: "Informativo", icon: "info" },
              { id: "reactivation", label: "Reactivación", icon: "user-check" },
            ].map(o => (
              <label key={o.id} style={{ padding: 10, borderRadius: 8, border: o.id === "promo" ? "2px solid var(--brand)" : "1px solid var(--border)", background: o.id === "promo" ? "var(--brand-soft)" : "white", cursor: "pointer", textAlign: "center" }}>
                <Icon name={o.icon} size={16} style={{ color: o.id === "promo" ? "var(--brand-active)" : "var(--fg-tertiary)", marginBottom: 4 }} />
                <div style={{ fontSize: 12.5, fontWeight: 500 }}>{o.label}</div>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
    <div>
      <div className="t-xs t-muted" style={{ textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8, fontWeight: 500 }}>Tu campaña</div>
      <div className="card" style={{ padding: 18 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
          <div style={{ width: 44, height: 44, borderRadius: 10, background: "var(--brand-soft)", color: "var(--brand-active)", display: "grid", placeItems: "center" }}>
            <Icon name="megaphone" size={18} />
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600 }}>{data.name || "Sin nombre"}</div>
            <div className="t-xs t-muted">{data.desc || "Sin descripción"}</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 12, color: "var(--fg-tertiary)" }}>
          <div><Icon name="users" size={11} style={{ marginRight: 4 }} /> Audiencia pendiente</div>
          <div><Icon name="message-circle" size={11} style={{ marginRight: 4 }} /> Mensaje pendiente</div>
          <div><Icon name="calendar" size={11} style={{ marginRight: 4 }} /> Programación pendiente</div>
        </div>
      </div>
    </div>
  </div>
);

const StepAudience = ({ data, set }) => (
  <>
    <div className="card">
      <div className="card__body">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 18 }}>
          {[
            { id: "segment", label: "Segmento guardado", icon: "users", desc: "Usa un grupo dinámico" },
            { id: "all", label: "Todos los contactos", icon: "user-check", desc: "2,847 contactos" },
            { id: "csv", label: "Subir CSV", icon: "upload", desc: "Lista propia" },
          ].map(o => (
            <label key={o.id} style={{ padding: 14, borderRadius: 10, border: data.audience === o.id ? "2px solid var(--brand)" : "1px solid var(--border)", background: data.audience === o.id ? "var(--brand-soft)" : "white", cursor: "pointer" }}>
              <input type="radio" name="aud" checked={data.audience === o.id} onChange={() => set("audience", o.id)} style={{ display: "none" }} />
              <Icon name={o.icon} size={20} style={{ color: data.audience === o.id ? "var(--brand-active)" : "var(--fg-tertiary)", marginBottom: 6 }} />
              <div style={{ fontSize: 13, fontWeight: 500 }}>{o.label}</div>
              <div className="t-xs t-muted">{o.desc}</div>
            </label>
          ))}
        </div>

        {data.audience === "segment" && (
          <div>
            <label className="field__label">Selecciona un segmento</label>
            <select className="input input--lg" value={data.segment} onChange={e => set("segment", e.target.value)}>
              <option>VIP Lima (118)</option>
              <option>Compradores recientes (247)</option>
              <option>Inactivos 90 días (1,432)</option>
              <option>B2B Mayoristas (38)</option>
              <option>Quejas recientes (11)</option>
            </select>
          </div>
        )}
      </div>
    </div>

    <div className="card" style={{ background: "var(--brand-soft)", borderColor: "var(--brand-soft-2)" }}>
      <div className="card__body" style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ width: 48, height: 48, borderRadius: 10, background: "white", color: "var(--brand-active)", display: "grid", placeItems: "center" }}>
          <Icon name="users" size={20} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 18, fontWeight: 600, color: "var(--brand-active)" }}>247 contactos coinciden</div>
          <div className="t-sm" style={{ color: "var(--brand-active)", opacity: 0.85 }}>Excluyendo bloqueados (7) y opt-outs (12)</div>
        </div>
        <button className="btn btn--secondary btn--sm"><Icon name="eye" size={12} /> Vista previa</button>
      </div>
    </div>

    <div style={{ padding: 14, background: "var(--bg-surface-2)", borderRadius: 10, fontSize: 12.5, color: "var(--fg-secondary)", display: "flex", gap: 10 }}>
      <Icon name="shield" size={15} style={{ color: "var(--info)", flexShrink: 0, marginTop: 2 }} />
      <div>
        <strong>Cumplimiento:</strong> automáticamente excluiremos contactos que hayan ejecutado opt-out (STOP), bloqueados, y aquellos que no han interactuado en los últimos 24 meses (anti-spam de WhatsApp Business).
      </div>
    </div>
  </>
);

const StepMessage = ({ data, set }) => (
  <div className="grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
    <div className="card">
      <div className="card__head">
        <div className="card__title">Contenido del mensaje</div>
      </div>
      <div className="card__body" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div className="field">
          <label className="field__label">Tipo de mensaje</label>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 6 }}>
            {[
              { id: "text", icon: "type", label: "Texto" },
              { id: "image", icon: "image", label: "Imagen" },
              { id: "file", icon: "paperclip", label: "Archivo" },
              { id: "template", icon: "layers", label: "Plantilla" },
            ].map(t => (
              <button key={t.id} onClick={() => set("mediaType", t.id)} className="btn btn--secondary btn--sm" style={{ background: data.mediaType === t.id ? "var(--brand-soft)" : "white", color: data.mediaType === t.id ? "var(--brand-active)" : "var(--fg-primary)", borderColor: data.mediaType === t.id ? "var(--brand-soft-2)" : "var(--border)" }}>
                <Icon name={t.icon} size={12} /> {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="field">
          <label className="field__label">Mensaje</label>
          <textarea className="input" rows={9} style={{ fontFamily: "var(--font-mono)", fontSize: 12.5, resize: "vertical" }} value={data.message} onChange={e => set("message", e.target.value)} />
          <div className="t-xs t-muted" style={{ marginTop: 6, display: "flex", justifyContent: "space-between" }}>
            <span><strong>*texto*</strong> negrita · <em>_texto_</em> cursiva · ~tachado~</span>
            <span>{data.message.length} caracteres · {Math.ceil(data.message.length / 160)} SMS</span>
          </div>
        </div>

        <div className="field">
          <label className="field__label">Variables disponibles</label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {["{{nombre}}", "{{empresa}}", "{{ciudad}}", "{{ultima_compra}}", "{{tag_principal}}"].map(v => (
              <span key={v} className="tag t-mono" style={{ cursor: "pointer" }}>{v}</span>
            ))}
          </div>
        </div>
      </div>
    </div>

    <div>
      <div className="t-xs t-muted" style={{ textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8, fontWeight: 500 }}>Vista previa en WhatsApp</div>
      <div style={{ padding: 14, background: "#ECE5DD", borderRadius: 12, border: "1px solid var(--border)", minHeight: 380 }}>
        <div style={{ background: "#075E54", color: "white", padding: "8px 12px", margin: "-14px -14px 12px", display: "flex", alignItems: "center", gap: 8, fontSize: 12.5 }}>
          <Icon name="chevron-left" size={14} />
          <div className="av av--sm" style={{ background: "var(--brand)" }}>C</div>
          <div style={{ fontWeight: 500 }}>Carla Ramos</div>
        </div>
        <div className="wa-bubble wa-bubble--out" style={{ alignSelf: "flex-end", marginLeft: "auto", whiteSpace: "pre-wrap", maxWidth: "92%" }}>
          {data.message.replace(/{{nombre}}/g, "Carla").replace(/\*([^*]+)\*/g, (_, t) => t)}
          <span className="time">10:00 ✓✓</span>
        </div>
      </div>
    </div>
  </div>
);

const StepSchedule = ({ data, set, navigate }) => (
  <>
    <div className="card">
      <div className="card__body">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 18 }}>
          {[
            { id: "now", label: "Enviar ahora", icon: "send", desc: "Empieza en ~30 segundos" },
            { id: "schedule", label: "Programar", icon: "calendar-clock", desc: "Fecha y hora específica" },
            { id: "recurring", label: "Recurrente", icon: "repeat", desc: "Cada N días/semanas" },
          ].map(o => (
            <label key={o.id} style={{ padding: 14, borderRadius: 10, border: data.schedule === o.id ? "2px solid var(--brand)" : "1px solid var(--border)", background: data.schedule === o.id ? "var(--brand-soft)" : "white", cursor: "pointer" }}>
              <input type="radio" name="sch" checked={data.schedule === o.id} onChange={() => set("schedule", o.id)} style={{ display: "none" }} />
              <Icon name={o.icon} size={20} style={{ color: data.schedule === o.id ? "var(--brand-active)" : "var(--fg-tertiary)", marginBottom: 6 }} />
              <div style={{ fontSize: 13, fontWeight: 500 }}>{o.label}</div>
              <div className="t-xs t-muted">{o.desc}</div>
            </label>
          ))}
        </div>

        {data.schedule === "schedule" && (
          <div className="grid grid--2" style={{ marginBottom: 18 }}>
            <Field label="Fecha" value={data.scheduleDate} />
            <Field label="Hora" value={data.scheduleTime} mono />
          </div>
        )}

        <div style={{ padding: 14, background: "var(--bg-surface-2)", borderRadius: 10, display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ fontSize: 13, fontWeight: 500, display: "flex", alignItems: "center", gap: 6 }}>
            <Icon name="timer" size={14} /> Velocidad de envío
          </div>
          <div className="t-xs t-muted">Delay entre mensajes para evitar bloqueos de WhatsApp Business.</div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <input type="range" min="3" max="15" step="1" value={data.delay} onChange={e => set("delay", parseInt(e.target.value))} style={{ flex: 1, accentColor: "var(--brand)" }} />
            <div style={{ width: 90, textAlign: "right", fontFamily: "var(--font-mono)", fontSize: 13, fontWeight: 600 }}>{data.delay} seg</div>
          </div>
          <div className="t-xs t-muted" style={{ fontFamily: "var(--font-mono)" }}>
            Tiempo total estimado: ~{Math.ceil(247 * data.delay / 60)} min para 247 contactos
          </div>
        </div>
      </div>
    </div>

    {/* Summary */}
    <div className="card" style={{ borderColor: "var(--brand-soft-2)" }}>
      <div className="card__head">
        <div className="card__title">Resumen final</div>
      </div>
      <div className="card__body" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, fontSize: 13 }}>
        <SummaryRow icon="megaphone" label="Campaña" value={data.name} />
        <SummaryRow icon="target" label="Objetivo" value="Promoción" />
        <SummaryRow icon="users" label="Audiencia" value={`${data.segment} · 247 contactos`} />
        <SummaryRow icon="message-square" label="Tipo" value="Texto · 217 caracteres" />
        <SummaryRow icon="calendar-clock" label="Envío" value={data.schedule === "now" ? "Ahora" : `${data.scheduleDate} · ${data.scheduleTime}`} />
        <SummaryRow icon="timer" label="Duración estimada" value={`~${Math.ceil(247 * data.delay / 60)} minutos`} />
      </div>
    </div>

    <div className="alert alert--warning">
      <Icon name="alert-triangle" size={16} style={{ flexShrink: 0, marginTop: 1 }} />
      <div>
        <div className="alert__title">Confirmación requerida</div>
        <div style={{ fontSize: 12.5 }}>
          Al lanzar enviarás un mensaje a <strong>247 contactos</strong>. Esta acción no se puede deshacer una vez iniciada (sí se puede pausar/cancelar mid-envío).
        </div>
      </div>
    </div>
  </>
);

const SummaryRow = ({ icon, label, value }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
    <Icon name={icon} size={15} style={{ color: "var(--brand)" }} />
    <div>
      <div className="t-xs t-muted">{label}</div>
      <div style={{ fontSize: 13, fontWeight: 500 }}>{value}</div>
    </div>
  </div>
);

export { AdminCampaignNew }
