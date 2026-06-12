// @ts-nocheck
import React from 'react'
import { Icon } from '@/lib/icons'
import { useRouter } from '@/lib/router'

const AdminBotConfig = () => {
  const [tab, setTab] = React.useState("identidad");
  const [tone, setTone] = React.useState("amigable");
  const [model, setModel] = React.useState("flash");
  const [temp, setTemp] = React.useState(0.7);
  const [welcome, setWelcome] = React.useState("¡Hola! Soy *Carlitos*, el asistente virtual de Bodegas Don Carlos 🍷\n\n¿En qué te puedo ayudar hoy?\n\n1️⃣ Catálogo y precios\n2️⃣ Delivery\n3️⃣ Hablar con un humano");
  const [advanced, setAdvanced] = React.useState(false);

  return (
    <div className="page">
      <Breadcrumbs actions={
        <>
          <button className="btn btn--ghost btn--sm"><Icon name="rotate-ccw" size={13} /> Descartar</button>
          <button className="btn btn--primary btn--sm"><Icon name="check" size={13} /> Guardar cambios</button>
        </>
      } />
      <div className="page__body">

      <div className="page__head">
        <div>
          <div className="ttl">Configuración del bot</div>
          <div className="sub">Define cómo se comporta, qué tono usa y cuándo escala a humanos.</div>
        </div>
      </div>

      <div className="tabs">
        {[
          { id: "identidad", label: "Identidad", icon: "user-circle" },
          { id: "bienvenida", label: "Bienvenida", icon: "message-square" },
          { id: "horarios", label: "Horarios", icon: "clock" },
          { id: "ia", label: "Comportamiento IA", icon: "sparkles" },
          { id: "escalamiento", label: "Escalamiento", icon: "users" },
        ].map(t => (
          <div key={t.id} className={"tabs__tab" + (tab === t.id ? " is-active" : "")} onClick={() => setTab(t.id)}>
            <Icon name={t.icon} size={14} /> {t.label}
          </div>
        ))}
      </div>

      {tab === "identidad" && (
        <div className="grid" style={{ gridTemplateColumns: "1.3fr 1fr" }}>
          <div className="card">
            <div className="card__body" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "flex", gap: 16 }}>
                <div style={{ width: 80, height: 80, borderRadius: 16, background: "var(--brand)", display: "grid", placeItems: "center", color: "white", fontSize: 28, fontWeight: 700, flexShrink: 0 }}>C</div>
                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
                  <div className="field">
                    <label className="field__label">Nombre del bot</label>
                    <input className="input" defaultValue="Carlitos" />
                    <div className="field__hint">Es lo primero que verá el cliente. Mejor algo corto y cercano.</div>
                  </div>
                </div>
              </div>
              <div className="field">
                <label className="field__label">Avatar</label>
                <div style={{ display: "flex", gap: 8 }}>
                  <button className="btn btn--secondary btn--sm"><Icon name="upload" size={13} /> Subir imagen</button>
                  <button className="btn btn--ghost btn--sm"><Icon name="palette" size={13} /> Generar con IA</button>
                </div>
              </div>
              <div className="field">
                <label className="field__label">Tono de voz</label>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
                  {[
                    { id: "formal", label: "Formal", desc: "Tú/Usted, sin emoji" },
                    { id: "amigable", label: "Amigable", desc: "Cercano, con emoji" },
                    { id: "casual", label: "Casual", desc: "Jerga peruana, relajado" },
                  ].map(t => (
                    <label key={t.id} style={{ padding: 12, borderRadius: 10, border: tone === t.id ? "2px solid var(--brand)" : "1px solid var(--border)", cursor: "pointer", background: tone === t.id ? "var(--brand-soft)" : "white" }}>
                      <input type="radio" name="tone" checked={tone === t.id} onChange={() => setTone(t.id)} style={{ display: "none" }} />
                      <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 2 }}>{t.label}</div>
                      <div className="t-xs t-muted">{t.desc}</div>
                    </label>
                  ))}
                </div>
              </div>
              <div className="field">
                <label className="field__label">Idioma principal</label>
                <select className="input" defaultValue="es-PE">
                  <option value="es-PE">Español (Perú)</option>
                  <option value="es">Español neutro</option>
                  <option value="en">English</option>
                  <option value="pt-BR">Português (BR)</option>
                </select>
              </div>
            </div>
          </div>

          <div>
            <div className="t-xs t-muted" style={{ textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8, fontWeight: 500 }}>Vista previa</div>
            <BotPreview tone={tone} text={tone === "formal" ? "Buenos días, soy Carlitos. ¿En qué puedo asistirle?" : tone === "casual" ? "¡Qué tal, mano! Soy Carlitos 🤙 ¿En qué te ayudo?" : "¡Hola! Soy Carlitos, ¿en qué te puedo ayudar hoy? 😊"} />
          </div>
        </div>
      )}

      {tab === "bienvenida" && (
        <div className="grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
          <div className="card">
            <div className="card__head">
              <div className="card__title">Mensaje de bienvenida</div>
              <div className="card__sub">Lo primero que envía el bot a cada nuevo contacto</div>
            </div>
            <div className="card__body">
              <textarea className="input" value={welcome} onChange={e => setWelcome(e.target.value)} rows={9} style={{ fontFamily: "var(--font-mono)", fontSize: 12.5, resize: "vertical" }} />
              <div className="t-xs t-muted" style={{ marginTop: 8, display: "flex", gap: 12 }}>
                <span><strong style={{ fontFamily: "var(--font-mono)" }}>*texto*</strong> = negrita</span>
                <span><em style={{ fontFamily: "var(--font-mono)" }}>_texto_</em> = cursiva</span>
                <span style={{ fontFamily: "var(--font-mono)" }}>~texto~ = tachado</span>
                <span style={{ marginLeft: "auto" }}>{welcome.length} caracteres</span>
              </div>
              <div style={{ marginTop: 16, padding: 12, background: "var(--bg-surface-2)", borderRadius: 8, fontSize: 12.5 }}>
                <div style={{ fontWeight: 500, marginBottom: 6, display: "flex", alignItems: "center", gap: 6 }}>
                  <Icon name="sparkles" size={13} style={{ color: "var(--brand)" }} /> Variables disponibles
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {["{{nombre}}", "{{empresa}}", "{{hora}}", "{{dia_semana}}"].map(v => (
                    <span key={v} className="tag t-mono" style={{ cursor: "pointer" }}>{v}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div>
            <div className="t-xs t-muted" style={{ textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8, fontWeight: 500 }}>Vista previa en WhatsApp</div>
            <WhatsAppPreview text={welcome.replace(/\*([^*]+)\*/g, "𝗯𝗼𝗹𝗱:$1")} />
          </div>
        </div>
      )}

      {tab === "horarios" && (
        <div className="card">
          <div className="card__head">
            <div>
              <div className="card__title">Horarios de atención</div>
              <div className="card__sub">Define cuándo opera el bot. Fuera de horario puede responder con un mensaje predeterminado.</div>
            </div>
          </div>
          <div className="card__body">
            <ScheduleGrid />
          </div>
        </div>
      )}

      {tab === "ia" && (
        <div className="grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
          <div className="card">
            <div className="card__body" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div className="field">
                <label className="field__label">Modelo de IA</label>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  {[
                    { id: "flash", name: "Gemini Flash", desc: "Rápido y económico · 1ms/token", price: "$0.075/1M" },
                    { id: "pro", name: "Gemini 2.5 Pro", desc: "Más preciso · 3ms/token", price: "$1.25/1M" },
                  ].map(m => (
                    <label key={m.id} style={{ padding: 12, borderRadius: 10, border: model === m.id ? "2px solid var(--brand)" : "1px solid var(--border)", cursor: "pointer", background: model === m.id ? "var(--brand-soft)" : "white" }}>
                      <input type="radio" name="model" checked={model === m.id} onChange={() => setModel(m.id)} style={{ display: "none" }} />
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
                        <div style={{ fontSize: 13, fontWeight: 500 }}>{m.name}</div>
                        <div className="t-xs t-mono t-muted">{m.price}</div>
                      </div>
                      <div className="t-xs t-muted">{m.desc}</div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="field">
                <label className="field__label">
                  Creatividad ({temp.toFixed(1)})
                  <span className="t-xs t-muted" style={{ fontWeight: 400, marginLeft: 6 }}>Más bajo = más predecible</span>
                </label>
                <input type="range" min="0" max="1" step="0.1" value={temp} onChange={e => setTemp(parseFloat(e.target.value))} style={{ width: "100%", accentColor: "var(--brand)" }} />
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--fg-tertiary)", fontFamily: "var(--font-mono)" }}>
                  <span>0.0 · estricto</span>
                  <span>0.5 · equilibrado</span>
                  <span>1.0 · creativo</span>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 12px", background: "var(--bg-surface-2)", borderRadius: 8 }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>Prompt base personalizado</div>
                  <div className="t-xs t-muted">Avanzado · puede romper el comportamiento por defecto</div>
                </div>
                <div className={"switch" + (advanced ? " is-on" : "")} onClick={() => setAdvanced(!advanced)}></div>
              </div>

              {advanced && (
                <div className="field">
                  <textarea className="input" rows={6} style={{ fontFamily: "var(--font-mono)", fontSize: 12 }} defaultValue={`Eres Carlitos, el asistente virtual de Bodegas Don Carlos.\nResponde en español peruano, con tono amigable pero profesional.\nUsa máximo 2 emoji por mensaje.\nNunca inventes precios — consulta el RAG.\nSi el cliente está molesto, deriva a un humano.`} />
                </div>
              )}
            </div>
          </div>
          <div>
            <div className="t-xs t-muted" style={{ textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8, fontWeight: 500 }}>Vista previa</div>
            <BotPreview tone={tone} text={temp < 0.3 ? "Estimado cliente, el horario de atención es de lunes a sábado de 9:00 a 22:00." : temp < 0.7 ? "¡Hola! Atendemos de lunes a sábado, 9am a 10pm. ¿Te muestro el catálogo?" : "Holiii 🍷 atendemos de lun-sáb (9am-10pm). Pero entre nos, los viernes en la tarde hay descuentos sabrosos 😉 ¿qué se te antoja?"} />
          </div>
        </div>
      )}

      {tab === "escalamiento" && (
        <div className="card">
          <div className="card__head">
            <div>
              <div className="card__title">Reglas de escalamiento a humano</div>
              <div className="card__sub">Cuándo el bot debe transferir la conversación a un agente</div>
            </div>
          </div>
          <div className="card__body" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <RuleRow on icon="repeat" title="Después de N intentos fallidos" desc="El bot no entendió 3 veces seguidas" value="3 intentos" />
            <RuleRow on icon="message-circle" title="Palabras clave detectadas" desc="agente, humano, hablar con persona, reclamo" value="4 palabras" />
            <RuleRow icon="heart-crack" title="Sentimiento muy negativo" desc="Detección por IA del tono del cliente" value="Umbral: -0.6" />
            <RuleRow on icon="alert-circle" title="Pide explícitamente hablar con humano" desc="Detectado por intención" value="Siempre" />
            <RuleRow icon="dollar-sign" title="Solicita facturación o devolución" desc="Temas sensibles a transferir" value="Configurable" />
          </div>
        </div>
      )}
      </div>
    </div>
  );
};

const RuleRow = ({ icon, title, desc, value, on: defaultOn }) => {
  const [on, setOn] = React.useState(!!defaultOn);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14, padding: 14, border: "1px solid var(--border)", borderRadius: 10 }}>
      <div style={{ width: 36, height: 36, borderRadius: 8, background: on ? "var(--brand-soft)" : "var(--bg-surface-2)", color: on ? "var(--brand-active)" : "var(--fg-tertiary)", display: "grid", placeItems: "center", flexShrink: 0 }}>
        <Icon name={icon} size={16} />
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 13.5, fontWeight: 500 }}>{title}</div>
        <div className="t-xs t-muted">{desc}</div>
      </div>
      <div style={{ fontSize: 12, color: "var(--fg-tertiary)", fontFamily: "var(--font-mono)" }}>{value}</div>
      <div className={"switch" + (on ? " is-on" : "")} onClick={() => setOn(!on)}></div>
    </div>
  );
};

const BotPreview = ({ text }) => (
  <div style={{ padding: 16, background: "#ECE5DD", borderRadius: 12, border: "1px solid var(--border)" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10, padding: "8px 10px", background: "#075E54", borderRadius: 8, color: "white" }}>
      <Icon name="chevron-left" size={16} />
      <div className="av av--sm" style={{ background: "var(--brand)" }}>C</div>
      <div style={{ fontSize: 12.5, fontWeight: 500 }}>Carlitos · en línea</div>
      <Icon name="video" size={14} style={{ marginLeft: "auto" }} />
      <Icon name="phone" size={14} />
      <Icon name="more-vertical" size={14} />
    </div>
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <div className="wa-bubble wa-bubble--in" style={{ whiteSpace: "pre-wrap" }}>
        {text}
        <span className="time">10:42</span>
      </div>
    </div>
  </div>
);

const WhatsAppPreview = ({ text }) => (
  <div style={{ padding: 14, background: "#ECE5DD", borderRadius: 12, border: "1px solid var(--border)", minHeight: 320 }}>
    <div className="wa-bubble wa-bubble--in" style={{ whiteSpace: "pre-wrap", fontSize: 13 }}>
      {text}
      <span className="time">10:42 ✓✓</span>
    </div>
  </div>
);

const ScheduleGrid = () => {
  const days = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
  const hours = Array.from({ length: 24 }, (_, i) => i);
  const [grid, setGrid] = React.useState(() => {
    const g = {};
    days.forEach((d, di) => {
      hours.forEach(h => {
        const weekday = di < 5;
        const sat = di === 5;
        const sun = di === 6;
        let on = false;
        if (weekday && h >= 9 && h < 22) on = true;
        if (sat && h >= 10 && h < 22) on = true;
        if (sun && h >= 11 && h < 20) on = true;
        g[`${di}-${h}`] = on;
      });
    });
    return g;
  });
  const toggle = (di, h) => setGrid({ ...grid, [`${di}-${h}`]: !grid[`${di}-${h}`] });
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "40px repeat(24, 1fr)", gap: 2, fontSize: 10 }}>
        <div></div>
        {hours.map(h => <div key={h} style={{ textAlign: "center", color: "var(--fg-muted)", fontFamily: "var(--font-mono)" }}>{h % 3 === 0 ? h : ""}</div>)}
        {days.map((d, di) => (
          <React.Fragment key={d}>
            <div style={{ color: "var(--fg-muted)", fontFamily: "var(--font-mono)", display: "flex", alignItems: "center", fontSize: 11 }}>{d}</div>
            {hours.map(h => (
              <div key={h} onClick={() => toggle(di, h)} style={{ aspectRatio: "1", borderRadius: 3, background: grid[`${di}-${h}`] ? "var(--brand)" : "var(--bg-surface-2)", cursor: "pointer", border: "1px solid white", transition: "background 80ms" }} />
            ))}
          </React.Fragment>
        ))}
      </div>
      <div style={{ marginTop: 16, padding: 14, background: "var(--bg-surface-2)", borderRadius: 8, display: "flex", alignItems: "center", gap: 12 }}>
        <Icon name="moon" size={16} style={{ color: "var(--fg-tertiary)" }} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 500 }}>Fuera de horario</div>
          <div className="t-xs t-muted">¿Qué responde el bot cuando no está activo?</div>
        </div>
        <select className="input" defaultValue="auto" style={{ width: 220 }}>
          <option value="auto">Mensaje predeterminado fuera de horario</option>
          <option value="silent">No responder</option>
          <option value="queue">Avisar que responderemos al volver</option>
        </select>
      </div>
    </div>
  );
};

export { AdminBotConfig }
