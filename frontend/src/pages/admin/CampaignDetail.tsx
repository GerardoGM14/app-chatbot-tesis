// @ts-nocheck
import React from 'react'
import { Icon } from '@/lib/icons'
import { useRouter } from '@/lib/router'

const AdminCampaignDetail = () => {
  const { navigate } = useRouter();
  const [progress, setProgress] = React.useState(412);
  const total = 856;

  React.useEffect(() => {
    if (progress >= total) return;
    const t = setTimeout(() => setProgress(p => Math.min(total, p + 7)), 1000);
    return () => clearTimeout(t);
  }, [progress]);

  const pct = (progress / total) * 100;
  const sent = progress;
  const delivered = Math.floor(progress * 0.985);
  const read = Math.floor(progress * 0.762);
  const replied = Math.floor(progress * 0.142);
  const failed = sent - delivered;

  return (
    <div className="page">
      <Breadcrumbs actions={
        <>
          <button className="btn btn--secondary btn--sm"><Icon name="copy" size={13} /> Duplicar</button>
          <button className="btn btn--secondary btn--sm"><Icon name="pause" size={13} /> Pausar</button>
          <button className="btn btn--danger-outline btn--sm"><Icon name="ban" size={13} /> Cancelar</button>
        </>
      } />
      <div className="page__body">
        <div className="page__head">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
              <span className="badge badge--brand"><Icon name="loader-2" size={11} style={{ animation: "spin 1s linear infinite" }} /> Enviando</span>
              <span className="badge badge--neutral t-mono">ID: CMP-2026-0042</span>
            </div>
            <div className="ttl">Vinos Reserva 2026</div>
            <div className="sub">Lanzada hace 12 minutos · audiencia: VIP Lima (856 contactos)</div>
          </div>
        </div>

        {/* Live progress card */}
        <div className="card">
          <div className="card__body">
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 10 }}>
              <div>
                <div className="t-xs t-muted" style={{ textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 500 }}>Progreso en vivo</div>
                <div style={{ fontSize: 32, fontWeight: 600, fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em", marginTop: 4 }}>
                  {sent.toLocaleString("es-PE")} <span style={{ color: "var(--fg-tertiary)", fontSize: 20, fontWeight: 400 }}>/ {total.toLocaleString("es-PE")}</span>
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div className="t-xs t-muted">Velocidad</div>
                <div style={{ fontSize: 20, fontWeight: 600, fontFamily: "var(--font-mono)" }}>~7 msg/s</div>
                <div className="t-xs t-muted" style={{ marginTop: 2 }}>ETA: {Math.max(0, Math.ceil((total - sent) / 7 / 60))} min</div>
              </div>
            </div>
            <div style={{ height: 14, background: "var(--bg-surface-2)", borderRadius: 999, overflow: "hidden", position: "relative" }}>
              <div style={{ width: pct + "%", height: "100%", background: "var(--brand)", borderRadius: 999, transition: "width 0.6s ease" }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 11.5, color: "var(--fg-tertiary)" }}>
              <span className="t-mono">{pct.toFixed(1)}% completado</span>
              <span>Iniciada a las 14:10 · ahora 14:22</span>
            </div>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid--4">
          <KPI label="Enviados" icon="send" value={sent.toString()} delta={`${(pct).toFixed(1)}%`} trend="up" foot="del total" />
          <KPI label="Entregados" icon="check-circle-2" value={delivered.toString()} delta={`${((delivered / Math.max(1, sent)) * 100).toFixed(1)}%`} trend="up" foot="✓✓ por WA" />
          <KPI label="Leídos" icon="eye" value={read.toString()} delta={`${((read / Math.max(1, sent)) * 100).toFixed(1)}%`} trend="up" foot="apertura" />
          <KPI label="Respondieron" icon="reply" value={replied.toString()} delta={`${((replied / Math.max(1, sent)) * 100).toFixed(1)}%`} trend="up" foot="engagement" />
        </div>

        <div className="grid" style={{ gridTemplateColumns: "1.4fr 1fr" }}>
          {/* Recipients table */}
          <div className="card">
            <div className="card__head">
              <div>
                <div className="card__title">Destinatarios</div>
                <div className="card__sub">Estado por contacto en tiempo real</div>
              </div>
              <div style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
                <button className="btn btn--secondary btn--sm"><Icon name="filter" size={12} /> Filtrar</button>
                <button className="btn btn--secondary btn--sm"><Icon name="download" size={12} /> Exportar</button>
              </div>
            </div>
            <table className="tbl">
              <thead><tr><th>Contacto</th><th>Estado</th><th>Hora</th><th>Detalle</th></tr></thead>
              <tbody>
                {[
                  { n: "Carla Ramos",       p: "+51 987 654 321", s: "read",      t: "14:22:18", d: "Leído hace 1 min", c: "#F97316" },
                  { n: "Lorena Pinto",      p: "+51 933 887 221", s: "replied",   t: "14:21:52", d: "Respondió: '¡Excelente!'", c: "#10B981" },
                  { n: "María J. Rivera",   p: "+51 988 776 554", s: "delivered", t: "14:21:30", d: "Entregado ✓✓", c: "#EF4444" },
                  { n: "Jorge Mendoza",     p: "+51 944 221 109", s: "delivered", t: "14:20:11", d: "Entregado ✓✓", c: "#F59E0B" },
                  { n: "Patricia Solano",   p: "+51 922 558 113", s: "sent",      t: "14:20:00", d: "Enviado ✓", c: "#06B6D4" },
                  { n: "Diego Castañeda",   p: "+51 911 446 778", s: "failed",    t: "14:19:48", d: "Error 408: timeout", c: "#8B5CF6" },
                  { n: "Luis Fernández",    p: "+51 967 442 880", s: "read",      t: "14:18:33", d: "Leído hace 4 min", c: "#84CC16" },
                ].map((r, i) => (
                  <tr key={i}>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div className="av av--sm" style={{ background: r.c }}>{initials(r.n)}</div>
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 500 }}>{r.n}</div>
                          <div className="t-xs t-mono t-muted">{r.p}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      {r.s === "sent" && <span className="badge badge--neutral"><Icon name="send" size={11} /> Enviado</span>}
                      {r.s === "delivered" && <span className="badge badge--info"><Icon name="check-check" size={11} /> Entregado</span>}
                      {r.s === "read" && <span className="badge badge--success"><Icon name="eye" size={11} /> Leído</span>}
                      {r.s === "replied" && <span className="badge badge--brand"><Icon name="reply" size={11} /> Respondió</span>}
                      {r.s === "failed" && <span className="badge badge--danger"><Icon name="x" size={11} /> Falló</span>}
                    </td>
                    <td className="t-sm t-mono t-muted">{r.t}</td>
                    <td className="t-sm t-muted">{r.d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Side panel */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="card">
              <div className="card__head"><div className="card__title">Mensaje enviado</div></div>
              <div className="card__body">
                <div style={{ padding: 12, background: "#ECE5DD", borderRadius: 10 }}>
                  <div className="wa-bubble wa-bubble--out" style={{ marginLeft: "auto", maxWidth: "100%" }}>
                    Hola {"{{nombre}}"} 👋{"\n\n"}Tenemos una selección especial de <strong>Vinos Reserva 2026</strong>...
                    <span className="time">14:22 ✓✓</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="card__head"><div className="card__title">Fallos · {failed}</div></div>
              <div className="card__body" style={{ fontSize: 12.5, color: "var(--fg-secondary)", display: "flex", flexDirection: "column", gap: 8 }}>
                {failed > 0 ? (
                  <>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span>Timeout (408)</span>
                      <span className="t-mono">{Math.max(0, failed - 1)}</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span>Número inválido</span>
                      <span className="t-mono">1</span>
                    </div>
                    <button className="btn btn--secondary btn--sm" style={{ marginTop: 6 }}><Icon name="refresh-cw" size={12} /> Reintentar fallos</button>
                  </>
                ) : (
                  <div className="t-xs t-muted">Sin fallos hasta ahora 🎉</div>
                )}
              </div>
            </div>

            <div className="card">
              <div className="card__head"><div className="card__title">Detalles</div></div>
              <div className="card__body" style={{ fontSize: 12.5, color: "var(--fg-secondary)", display: "flex", flexDirection: "column", gap: 8 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}><span className="t-muted">Creada por</span><span>Renzo Vega</span></div>
                <div style={{ display: "flex", justifyContent: "space-between" }}><span className="t-muted">Iniciada</span><span>Hoy 14:10</span></div>
                <div style={{ display: "flex", justifyContent: "space-between" }}><span className="t-muted">Audiencia</span><span>VIP Lima</span></div>
                <div style={{ display: "flex", justifyContent: "space-between" }}><span className="t-muted">Delay</span><span className="t-mono">5 seg</span></div>
                <div style={{ display: "flex", justifyContent: "space-between" }}><span className="t-muted">Costo aprox</span><span className="t-mono">S/ 42.80</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export { AdminCampaignDetail }
