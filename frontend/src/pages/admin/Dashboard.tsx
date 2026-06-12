// @ts-nocheck
import React from 'react'
import { Icon } from '@/lib/icons'
import { useRouter } from '@/lib/router'

const AdminDashboard = () => {
  const { navigate } = useRouter();

  return (
    <div className="page">
      <Breadcrumbs actions={
        <>
          <button className="btn btn--secondary btn--sm"><Icon name="download" size={13} /> Exportar</button>
          <button className="btn btn--secondary btn--sm"><Icon name="calendar" size={13} /> Últimos 30 días</button>
        </>
      } />
      <div className="page__body">

      {/* Banner sesión */}
      <div className="alert alert--warning" style={{ alignItems: "center" }}>
        <Icon name="alert-triangle" size={18} style={{ flexShrink: 0 }} />
        <div>
          <div className="alert__title">La sesión de WhatsApp expira en 4 días</div>
          <div style={{ fontSize: 12.5 }}>Vuelve a escanear el QR para evitar interrupciones en la atención automática.</div>
        </div>
        <div className="alert__actions">
          <button className="btn btn--secondary btn--sm" onClick={() => navigate("/admin/whatsapp")}>Revisar conexión</button>
        </div>
      </div>

      <div className="page__head">
        <div>
          <div className="ttl">Hola Renzo 👋</div>
          <div className="sub">Esto es lo que pasó hoy en <strong>Bodegas Don Carlos</strong>.</div>
        </div>
        <div className="actions">
          <button className="btn btn--secondary btn--sm"><Icon name="filter" size={13} /> Filtros</button>
          <button className="btn btn--primary btn--sm" onClick={() => navigate("/admin/campaigns/new")}><Icon name="megaphone" size={13} /> Nueva campaña</button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid--4">
        <KPI label="Conversaciones hoy" icon="messages-square" value="284" delta="+12%" trend="up" foot="vs ayer (253)" />
        <KPI label="Resueltas por bot" icon="bot" value="78.6%" delta="+3.2pp" trend="up" foot="objetivo: 75%" />
        <KPI label="Tiempo medio respuesta" icon="timer" value="42s" delta="-8s" trend="up" foot="bot + humano" />
        <KPI label="Escalados pendientes" icon="alert-circle" value="7" delta="3 nuevos" trend="flat" foot="esperando agente" />
      </div>

      <div className="grid" style={{ gridTemplateColumns: "2fr 1fr" }}>
        {/* Heatmap */}
        <div className="card">
          <div className="card__head">
            <div>
              <div className="card__title">Conversaciones por hora</div>
              <div className="card__sub">Distribución de mensajes recibidos durante la última semana</div>
            </div>
            <div style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
              <span className="badge badge--neutral"><span className="dot" style={{ background: "var(--brand-soft-2)" }}></span> Bajo</span>
              <span className="badge badge--brand"><span className="dot"></span> Alto</span>
            </div>
          </div>
          <div className="card__body">
            <Heatmap />
          </div>
        </div>

        {/* Top intents */}
        <div className="card">
          <div className="card__head">
            <div>
              <div className="card__title">Top intenciones</div>
              <div className="card__sub">Lo que más preguntan</div>
            </div>
          </div>
          <div className="card__body" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              { label: "Horario de atención", n: 142, pct: 0.92 },
              { label: "Catálogo / precios", n: 118, pct: 0.76 },
              { label: "Delivery / cobertura", n: 96, pct: 0.62 },
              { label: "Métodos de pago", n: 71, pct: 0.46 },
              { label: "Reclamos", n: 28, pct: 0.18 },
            ].map(r => (
              <div key={r.label}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, fontSize: 12.5 }}>
                  <span>{r.label}</span>
                  <span className="t-mono t-muted">{r.n}</span>
                </div>
                <div style={{ height: 6, background: "var(--bg-surface-2)", borderRadius: 999, overflow: "hidden" }}>
                  <div style={{ width: (r.pct * 100) + "%", height: "100%", background: "var(--brand)", borderRadius: 999 }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Latest conversations */}
      <div className="card">
        <div className="card__head">
          <div>
            <div className="card__title">Últimas conversaciones</div>
            <div className="card__sub">Los chats más recientes en tu inbox</div>
          </div>
          <button className="btn btn--ghost btn--sm" style={{ marginLeft: "auto" }} onClick={() => navigate("/admin/conversations")}>
            Ver todas <Icon name="arrow-right" size={13} />
          </button>
        </div>
        <table className="tbl">
          <thead>
            <tr>
              <th>Contacto</th>
              <th>Último mensaje</th>
              <th>Estado</th>
              <th>Asignado a</th>
              <th>Hora</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {[
              { name: "Carla Ramos", phone: "+51 987 654 321", msg: "Gracias, lo recibo mañana entonces", state: "bot", agent: "Bot", time: "hace 2 min", color: "#F97316" },
              { name: "Miguel Salinas", phone: "+51 999 123 456", msg: "Necesito hablar con un humano por favor", state: "escalated", agent: "María L.", time: "hace 8 min", color: "#3B82F6" },
              { name: "Lorena Pinto", phone: "+51 933 887 221", msg: "¿Tienen pisco Quebranta en stock?", state: "bot", agent: "Bot", time: "hace 14 min", color: "#10B981" },
              { name: "Diego Castañeda", phone: "+51 911 446 778", msg: "Listo, ya hice la transferencia", state: "human", agent: "Renzo V.", time: "hace 22 min", color: "#8B5CF6" },
              { name: "Ana Bermúdez", phone: "+51 987 102 334", msg: "Mi pedido nunca llegó 😡", state: "escalated", agent: "Sin asignar", time: "hace 31 min", color: "#EC4899" },
            ].map((r, i) => (
              <tr key={i} style={{ cursor: "pointer" }}>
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
                  {r.state === "bot" && <span className="badge badge--brand"><Icon name="bot" size={11} /> Bot</span>}
                  {r.state === "human" && <span className="badge badge--info"><Icon name="user" size={11} /> Humano</span>}
                  {r.state === "escalated" && <span className="badge badge--warning"><Icon name="alert-triangle" size={11} /> Escalado</span>}
                </td>
                <td className="t-sm">{r.agent}</td>
                <td className="t-sm t-muted">{r.time}</td>
                <td style={{ textAlign: "right" }}>
                  <button className="btn btn--ghost btn--sm"><Icon name="external-link" size={13} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Bottom row */}
      <div className="grid grid--3">
        <QuickActionCard icon="qr-code" title="Estado del bot" sub="Conectado · +51 987 000 111" cta="Gestionar" onClick={() => navigate("/admin/whatsapp")} />
        <QuickActionCard icon="book-open" title="Base de conocimiento" sub="32 documentos · 148 MB" cta="Agregar documentos" onClick={() => navigate("/admin/knowledge")} />
        <QuickActionCard icon="megaphone" title="Próxima campaña" sub="Promo Día del Padre · sáb 14 jun" cta="Ver detalle" onClick={() => navigate("/admin/campaigns/1")} />
      </div>
      </div>
    </div>
  );
};

// ---------- helpers ----------
const KPI = ({ label, value, delta, trend, foot, icon }) => (
  <div className="kpi">
    <div className="kpi__label">
      {icon && <Icon name={icon} size={13} />} {label}
    </div>
    <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
      <div className="kpi__value">{value}</div>
      <div className={"kpi__delta " + (trend || "flat")}>
        <Icon name={trend === "up" ? "trending-up" : trend === "down" ? "trending-down" : "minus"} size={12} />
        {delta}
      </div>
    </div>
    <div className="kpi__foot">{foot}</div>
  </div>
);

const QuickActionCard = ({ icon, title, sub, cta, onClick }) => (
  <div className="card" style={{ display: "flex", padding: 16, gap: 14, alignItems: "center" }}>
    <div style={{ width: 40, height: 40, borderRadius: 10, background: "var(--brand-soft)", color: "var(--brand-active)", display: "grid", placeItems: "center", flexShrink: 0 }}>
      <Icon name={icon} size={18} />
    </div>
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ fontSize: 13.5, fontWeight: 600 }}>{title}</div>
      <div className="t-xs t-muted truncate">{sub}</div>
    </div>
    <button className="btn btn--ghost btn--sm" onClick={onClick}>
      {cta} <Icon name="chevron-right" size={13} />
    </button>
  </div>
);

const Heatmap = () => {
  const days = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
  const hours = Array.from({ length: 24 }, (_, i) => i);
  // Deterministic pseudo-random heatmap
  const val = (d, h) => {
    const peakHours = [9, 10, 11, 14, 15, 16, 19, 20];
    let base = peakHours.includes(h) ? 0.6 : 0.18;
    if (h >= 0 && h < 7) base = 0.04;
    if (d >= 5 && (h >= 19 || h < 12)) base *= 1.3;
    if (d === 6 && h >= 13 && h <= 17) base *= 1.5;
    base += ((d * 7 + h * 13) % 11) / 100;
    return Math.min(1, base);
  };
  const colorFor = (v) => {
    if (v < 0.05) return "var(--bg-surface-2)";
    const alpha = Math.min(1, 0.15 + v * 0.85);
    return `rgba(255, 107, 26, ${alpha})`;
  };
  return (
    <div style={{ display: "grid", gridTemplateColumns: "32px repeat(24, 1fr)", gap: 3, fontSize: 10 }}>
      <div></div>
      {hours.map(h => <div key={h} style={{ textAlign: "center", color: "var(--fg-muted)", fontFamily: "var(--font-mono)" }}>{h % 3 === 0 ? h : ""}</div>)}
      {days.map((d, di) => (
        <React.Fragment key={d}>
          <div style={{ color: "var(--fg-muted)", fontFamily: "var(--font-mono)", display: "flex", alignItems: "center" }}>{d}</div>
          {hours.map(h => {
            const v = val(di, h);
            return <div key={h} title={`${d} ${h}:00 — ${Math.round(v * 80)} conv.`} style={{ aspectRatio: "1", borderRadius: 3, background: colorFor(v), border: "1px solid rgba(0,0,0,0.02)" }} />;
          })}
        </React.Fragment>
      ))}
    </div>
  );
};

function initials(name) {
  return name.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase();
}

export { AdminDashboard, Heatmap, initials, KPI, QuickActionCard }
