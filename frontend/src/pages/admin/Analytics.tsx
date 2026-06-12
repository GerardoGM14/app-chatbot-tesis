// @ts-nocheck
import React from 'react'
import { Icon } from '@/lib/icons'
import { useRouter } from '@/lib/router'

const AdminAnalytics = () => {
  const [range, setRange] = React.useState("30d");

  return (
    <div className="page">
      <Breadcrumbs actions={
        <>
          <button className="btn btn--secondary btn--sm"><Icon name="download" size={13} /> Exportar PDF</button>
          <button className="btn btn--secondary btn--sm"><Icon name="share-2" size={13} /> Compartir</button>
        </>
      } />
      <div className="page__body">
        <div className="page__head">
          <div>
            <div className="ttl">Analíticas</div>
            <div className="sub">Rendimiento del bot y de tu operación · datos agregados anonimizados</div>
          </div>
          <div className="actions">
            <div style={{ display: "flex", padding: 2, background: "var(--bg-surface-2)", borderRadius: 7 }}>
              {["7d", "30d", "90d", "1y"].map(r => (
                <button key={r} onClick={() => setRange(r)} className="btn btn--sm" style={{ background: range === r ? "white" : "transparent", color: range === r ? "var(--fg-primary)" : "var(--fg-tertiary)", boxShadow: range === r ? "var(--shadow-xs)" : "none", padding: "4px 12px", fontSize: 12 }}>{r === "7d" ? "7 días" : r === "30d" ? "30 días" : r === "90d" ? "90 días" : "1 año"}</button>
              ))}
            </div>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid--4">
          <KPI label="Conversaciones" icon="messages-square" value="8,432" delta="+18%" trend="up" foot="vs período anterior" />
          <KPI label="Tasa resolución bot" icon="bot" value="78.6%" delta="+3.2pp" trend="up" foot="objetivo: 75%" />
          <KPI label="Tiempo medio respuesta" icon="timer" value="42s" delta="-8s" trend="up" foot="bot + humano" />
          <KPI label="NPS promedio" icon="star" value="8.4" delta="+0.3" trend="up" foot="113 respuestas" />
        </div>

        {/* Big line chart */}
        <div className="card">
          <div className="card__head">
            <div>
              <div className="card__title">Volumen de conversaciones</div>
              <div className="card__sub">Mensajes recibidos por día · últimos 30 días</div>
            </div>
            <div style={{ marginLeft: "auto", display: "flex", gap: 14, fontSize: 11.5, color: "var(--fg-tertiary)" }}>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}><span style={{ width: 8, height: 8, borderRadius: 2, background: "var(--brand)" }}></span> Bot</span>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}><span style={{ width: 8, height: 8, borderRadius: 2, background: "var(--info)" }}></span> Humano</span>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}><span style={{ width: 8, height: 8, borderRadius: 2, background: "var(--warning)" }}></span> Escaladas</span>
            </div>
          </div>
          <div className="card__body" style={{ height: 280 }}>
            <LineChart />
          </div>
        </div>

        <div className="grid" style={{ gridTemplateColumns: "1.4fr 1fr" }}>
          {/* Top questions */}
          <div className="card">
            <div className="card__head">
              <div>
                <div className="card__title">Preguntas frecuentes detectadas</div>
                <div className="card__sub">Lo que más te preguntan tus clientes</div>
              </div>
            </div>
            <div className="card__body" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { label: "Horario de atención", n: 1842, pct: 0.92, resolved: 0.98 },
                { label: "Catálogo / precios", n: 1418, pct: 0.71, resolved: 0.86 },
                { label: "Delivery / cobertura", n: 1186, pct: 0.59, resolved: 0.92 },
                { label: "Métodos de pago", n: 871, pct: 0.43, resolved: 0.94 },
                { label: "Estado de pedido", n: 642, pct: 0.32, resolved: 0.72 },
                { label: "Reclamos", n: 287, pct: 0.14, resolved: 0.18 },
                { label: "Devoluciones", n: 142, pct: 0.07, resolved: 0.34 },
              ].map(r => (
                <div key={r.label}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, fontSize: 12.5 }}>
                    <span style={{ fontWeight: 500 }}>{r.label}</span>
                    <span className="t-mono t-muted">{r.n.toLocaleString("es-PE")} · {(r.resolved * 100).toFixed(0)}% resueltas</span>
                  </div>
                  <div style={{ height: 6, background: "var(--bg-surface-2)", borderRadius: 999, overflow: "hidden", position: "relative" }}>
                    <div style={{ width: (r.pct * 100) + "%", height: "100%", background: r.resolved >= 0.7 ? "var(--brand)" : "var(--warning)", borderRadius: 999 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sentiment + NPS */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="card">
              <div className="card__head">
                <div className="card__title">Sentimiento del cliente</div>
              </div>
              <div className="card__body">
                <SentimentBar pos={68} neu={24} neg={8} />
              </div>
            </div>

            <div className="card">
              <div className="card__head">
                <div className="card__title">NPS por mes</div>
              </div>
              <div className="card__body" style={{ height: 160 }}>
                <BarChart />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid--2">
          {/* Word cloud */}
          <div className="card">
            <div className="card__head">
              <div className="card__title">Palabras clave</div>
              <div className="card__sub">Lo más mencionado en conversaciones</div>
            </div>
            <div className="card__body" style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", justifyContent: "center", minHeight: 200, padding: 24 }}>
              {[
                { w: "delivery", s: 36, c: "var(--brand-active)" },
                { w: "pisco", s: 30, c: "var(--brand)" },
                { w: "vino", s: 26, c: "var(--fg-primary)" },
                { w: "precio", s: 22, c: "var(--info)" },
                { w: "horario", s: 22, c: "var(--brand-active)" },
                { w: "catálogo", s: 18, c: "var(--fg-primary)" },
                { w: "Yape", s: 18, c: "var(--success)" },
                { w: "Surco", s: 16, c: "var(--fg-tertiary)" },
                { w: "factura", s: 16, c: "var(--info)" },
                { w: "Miraflores", s: 14, c: "var(--fg-tertiary)" },
                { w: "envío", s: 14, c: "var(--brand)" },
                { w: "promoción", s: 13, c: "var(--warning)" },
                { w: "transferencia", s: 12, c: "var(--success)" },
                { w: "stock", s: 12, c: "var(--fg-primary)" },
                { w: "descuento", s: 12, c: "var(--warning)" },
                { w: "Quebranta", s: 11, c: "var(--brand-active)" },
                { w: "RUC", s: 10, c: "var(--info)" },
                { w: "reclamo", s: 10, c: "var(--danger)" },
              ].map(t => (
                <span key={t.w} style={{ fontSize: t.s, fontWeight: 600, color: t.c, lineHeight: 1.2, letterSpacing: "-0.01em" }}>{t.w}</span>
              ))}
            </div>
          </div>

          {/* Performance by agent */}
          <div className="card">
            <div className="card__head">
              <div className="card__title">Rendimiento por agente</div>
              <div className="card__sub">Solo conversaciones escaladas a humano</div>
            </div>
            <table className="tbl">
              <thead><tr><th>Agente</th><th>Convs.</th><th>Resp. media</th><th>NPS</th></tr></thead>
              <tbody>
                {[
                  { n: "María López", c: "#10B981", conv: 142, t: "1m 22s", nps: 9.1 },
                  { n: "Renzo Vega", c: "#FF6B1A", conv: 87, t: "2m 04s", nps: 8.7 },
                  { n: "Carlos Tejada", c: "#3B82F6", conv: 76, t: "1m 48s", nps: 8.4 },
                  { n: "Patricia Ruiz", c: "#8B5CF6", conv: 42, t: "3m 11s", nps: 7.9 },
                ].map((a, i) => (
                  <tr key={i}>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div className="av av--sm" style={{ background: a.c }}>{initials(a.n)}</div>
                        <span style={{ fontSize: 13 }}>{a.n}</span>
                      </div>
                    </td>
                    <td className="t-sm t-mono">{a.conv}</td>
                    <td className="t-sm t-mono">{a.t}</td>
                    <td>
                      <span className="badge" style={{ background: a.nps >= 8.5 ? "var(--success-soft)" : "var(--warning-soft)", color: a.nps >= 8.5 ? "var(--success-fg)" : "var(--warning-fg)", borderColor: "transparent" }}>{a.nps.toFixed(1)}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

const LineChart = () => {
  const W = 760, H = 240, pad = 36;
  const days = 30;
  const series = (seed, max) => {
    const arr = [];
    for (let i = 0; i < days; i++) {
      const t = (i + seed * 11) * 0.6;
      arr.push(Math.max(5, Math.round(max * (0.5 + 0.35 * Math.sin(t) + 0.15 * Math.sin(t * 2.3) + ((i * seed) % 7) / 30))));
    }
    return arr;
  };
  const bot = series(2, 320);
  const human = series(5, 88);
  const escalated = series(7, 42);
  const maxY = Math.max(...bot, ...human, ...escalated, 1);
  const xFor = i => pad + (i / (days - 1)) * (W - pad * 2);
  const yFor = v => H - pad - (v / maxY) * (H - pad * 2);
  const path = (arr) => arr.map((v, i) => (i ? "L" : "M") + xFor(i) + " " + yFor(v)).join(" ");
  const fill = (arr) => path(arr) + ` L ${xFor(days - 1)} ${H - pad} L ${xFor(0)} ${H - pad} Z`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" style={{ width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="brand-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--brand)" stopOpacity="0.25" />
          <stop offset="100%" stopColor="var(--brand)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* grid */}
      {[0, 0.25, 0.5, 0.75, 1].map((p, i) => {
        const y = H - pad - p * (H - pad * 2);
        return <line key={i} x1={pad} x2={W - pad} y1={y} y2={y} stroke="var(--border-subtle)" strokeWidth="1" />;
      })}
      {[0, 0.25, 0.5, 0.75, 1].map((p, i) => {
        const v = Math.round(p * maxY);
        const y = H - pad - p * (H - pad * 2);
        return <text key={"l" + i} x={pad - 8} y={y + 3} fontSize="9" fill="var(--fg-muted)" textAnchor="end" fontFamily="var(--font-mono)">{v}</text>;
      })}
      {/* x labels */}
      {[0, 7, 14, 21, 29].map(i => (
        <text key={"x" + i} x={xFor(i)} y={H - pad + 14} fontSize="9" fill="var(--fg-muted)" textAnchor="middle" fontFamily="var(--font-mono)">{i + 1}</text>
      ))}
      <path d={fill(bot)} fill="url(#brand-area)" />
      <path d={path(bot)} fill="none" stroke="var(--brand)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d={path(human)} fill="none" stroke="var(--info)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d={path(escalated)} fill="none" stroke="var(--warning)" strokeWidth="2" strokeDasharray="3 3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

const BarChart = () => {
  const W = 360, H = 140, pad = 20;
  const months = ["Dic", "Ene", "Feb", "Mar", "Abr", "May"];
  const vals = [7.2, 7.6, 7.9, 8.1, 8.2, 8.4];
  const max = 10;
  const bw = (W - pad * 2) / months.length * 0.6;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" style={{ width: "100%", height: "100%" }}>
      <line x1={pad} x2={W - pad} y1={H - pad} y2={H - pad} stroke="var(--border)" />
      {months.map((m, i) => {
        const v = vals[i];
        const h = (v / max) * (H - pad * 2);
        const x = pad + ((W - pad * 2) / months.length) * i + ((W - pad * 2) / months.length - bw) / 2;
        const y = H - pad - h;
        return (
          <g key={m}>
            <rect x={x} y={y} width={bw} height={h} rx="3" fill={i === months.length - 1 ? "var(--brand)" : "var(--brand-soft-2)"} />
            <text x={x + bw / 2} y={y - 4} fontSize="9" fill="var(--fg-secondary)" textAnchor="middle" fontFamily="var(--font-mono)">{v}</text>
            <text x={x + bw / 2} y={H - pad + 12} fontSize="9" fill="var(--fg-muted)" textAnchor="middle" fontFamily="var(--font-mono)">{m}</text>
          </g>
        );
      })}
    </svg>
  );
};

const SentimentBar = ({ pos, neu, neg }) => (
  <div>
    <div style={{ display: "flex", height: 20, borderRadius: 6, overflow: "hidden", marginBottom: 12 }}>
      <div style={{ width: pos + "%", background: "var(--success)" }}></div>
      <div style={{ width: neu + "%", background: "var(--bg-surface-3)" }}></div>
      <div style={{ width: neg + "%", background: "var(--danger)" }}></div>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, fontSize: 12 }}>
      <div><span style={{ display: "inline-block", width: 8, height: 8, borderRadius: 2, background: "var(--success)", marginRight: 6 }}></span> Positivo · <strong className="t-mono">{pos}%</strong></div>
      <div><span style={{ display: "inline-block", width: 8, height: 8, borderRadius: 2, background: "var(--bg-surface-3)", marginRight: 6 }}></span> Neutro · <strong className="t-mono">{neu}%</strong></div>
      <div><span style={{ display: "inline-block", width: 8, height: 8, borderRadius: 2, background: "var(--danger)", marginRight: 6 }}></span> Negativo · <strong className="t-mono">{neg}%</strong></div>
    </div>
  </div>
);

export { AdminAnalytics, LineChart }
