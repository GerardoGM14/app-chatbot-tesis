// @ts-nocheck
import React from 'react'
import { Icon } from '@/lib/icons'
import { useRouter } from '@/lib/router'

const AdminScheduled = () => {
  const days = ["L", "M", "M", "J", "V", "S", "D"];
  // Generate a calendar grid for "Junio 2026" — June 2026 starts on Monday
  const monthDays = Array.from({ length: 30 }, (_, i) => i + 1);
  const offset = 0; // June 1, 2026 is Monday

  const events = {
    3: [{ id: 1, time: "10:00", title: "Recordatorio pago", color: "var(--info)" }],
    7: [{ id: 2, time: "09:00", title: "Buenos días VIP", color: "var(--brand)" }],
    10: [{ id: 3, time: "14:00", title: "Encuesta NPS", color: "var(--success)" }],
    14: [
      { id: 4, time: "10:00", title: "Promo Día del Padre", color: "var(--brand)" },
      { id: 5, time: "18:00", title: "Recordatorio compra", color: "var(--info)" },
    ],
    21: [{ id: 6, time: "12:00", title: "Catálogo invierno", color: "var(--warning)" }],
    25: [{ id: 7, time: "09:00", title: "Encuesta calidad", color: "var(--success)" }],
    28: [{ id: 8, time: "11:00", title: "Reactivación", color: "var(--fg-tertiary)" }],
  };

  const upcoming = [
    { d: "Sáb 14 jun", t: "10:00", title: "Promo Día del Padre", who: "Compradores · 1,240 contactos", state: "scheduled", color: "var(--brand)" },
    { d: "Sáb 14 jun", t: "18:00", title: "Recordatorio compra", who: "Carrito abandonado · 32 contactos", state: "scheduled", color: "var(--info)" },
    { d: "Sáb 21 jun", t: "12:00", title: "Catálogo invierno", who: "Todos · 2,847 contactos", state: "scheduled", color: "var(--warning)" },
    { d: "Mié 25 jun", t: "09:00", title: "Encuesta calidad", who: "Compradores · 247 contactos", state: "scheduled", color: "var(--success)" },
    { d: "Sáb 28 jun", t: "11:00", title: "Reactivación inactivos", who: "Inactivos 90d · 1,432 contactos", state: "scheduled", color: "var(--fg-tertiary)" },
  ];

  return (
    <div className="page">
      <Breadcrumbs actions={
        <>
          <button className="btn btn--secondary btn--sm"><Icon name="list" size={13} /> Vista lista</button>
          <button className="btn btn--primary btn--sm"><Icon name="plus" size={13} /> Programar mensaje</button>
        </>
      } />
      <div className="page__body">
        <div className="page__head">
          <div>
            <div className="ttl">Mensajes programados</div>
            <div className="sub">Calendario de envíos y recordatorios automáticos</div>
          </div>
        </div>

        <div className="grid" style={{ gridTemplateColumns: "1fr 360px" }}>
          {/* Calendar */}
          <div className="card">
            <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--border-subtle)", display: "flex", alignItems: "center", gap: 10 }}>
              <button className="btn btn--ghost btn--icon"><Icon name="chevron-left" size={16} /></button>
              <div style={{ fontSize: 15, fontWeight: 600 }}>Junio 2026</div>
              <button className="btn btn--ghost btn--icon"><Icon name="chevron-right" size={16} /></button>
              <button className="btn btn--secondary btn--sm" style={{ marginLeft: 8 }}>Hoy</button>
              <div style={{ marginLeft: "auto", display: "flex", gap: 4 }}>
                <button className="btn btn--secondary btn--sm" style={{ background: "var(--brand-soft)", color: "var(--brand-active)", borderColor: "var(--brand-soft-2)" }}>Mes</button>
                <button className="btn btn--ghost btn--sm">Semana</button>
                <button className="btn btn--ghost btn--sm">Día</button>
              </div>
            </div>
            <div style={{ padding: 14 }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 2 }}>
                {days.map((d, i) => (
                  <div key={i} style={{ padding: "8px 4px", fontSize: 11, color: "var(--fg-tertiary)", textAlign: "center", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.04em" }}>{d}</div>
                ))}
                {Array.from({ length: offset }).map((_, i) => <div key={"o" + i}></div>)}
                {monthDays.map(day => {
                  const ev = events[day] || [];
                  const isToday = day === 4;
                  return (
                    <div key={day} style={{ minHeight: 86, padding: 6, border: "1px solid var(--border-subtle)", borderRadius: 6, background: isToday ? "var(--brand-soft)" : "white" }}>
                      <div style={{ fontSize: 12, fontWeight: isToday ? 600 : 500, color: isToday ? "var(--brand-active)" : "var(--fg-primary)", marginBottom: 4, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        {day}
                        {isToday && <span className="badge badge--brand" style={{ fontSize: 9, padding: "0 4px" }}>Hoy</span>}
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                        {ev.map(e => (
                          <div key={e.id} style={{ fontSize: 10.5, padding: "2px 5px", background: "white", border: "1px solid var(--border)", borderLeft: "3px solid " + e.color, borderRadius: 3, lineHeight: 1.3, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", cursor: "pointer" }}>
                            <span className="t-mono" style={{ color: "var(--fg-tertiary)" }}>{e.time}</span> {e.title}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Upcoming list */}
          <div className="card">
            <div className="card__head">
              <div>
                <div className="card__title">Próximos envíos</div>
                <div className="card__sub">5 mensajes en cola</div>
              </div>
            </div>
            <div style={{ padding: 0 }}>
              {upcoming.map((u, i) => (
                <div key={i} style={{ padding: 14, borderBottom: i < upcoming.length - 1 ? "1px solid var(--border-subtle)" : "none", display: "flex", gap: 12 }}>
                  <div style={{ width: 4, alignSelf: "stretch", background: u.color, borderRadius: 2 }}></div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                      <span className="t-xs t-mono t-muted">{u.d} · {u.t}</span>
                    </div>
                    <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 2 }}>{u.title}</div>
                    <div className="t-xs t-muted">{u.who}</div>
                  </div>
                  <button className="btn btn--ghost btn--sm" style={{ alignSelf: "flex-start" }}><Icon name="more-vertical" size={13} /></button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export { AdminScheduled }
