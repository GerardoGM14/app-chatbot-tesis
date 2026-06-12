// @ts-nocheck
import React from 'react'
import { Icon } from '@/lib/icons'
import { useRouter } from '@/lib/router'

const AdminSegments = () => {
  const [editing, setEditing] = React.useState(false);

  const segments = [
    { id: 1, name: "VIP Lima", icon: "star", desc: "Clientes con tag 'vip' Y residentes en Lima", count: 118, color: "var(--warning)" },
    { id: 2, name: "Compradores recientes", icon: "shopping-bag", desc: "Compraron en últimos 30 días", count: 247, color: "var(--success)" },
    { id: 3, name: "Inactivos 90 días", icon: "user-minus", desc: "Sin interacción en últimos 90 días", count: 1432, color: "var(--fg-tertiary)" },
    { id: 4, name: "B2B Mayoristas", icon: "building-2", desc: "Tag 'mayorista'", count: 38, color: "var(--info)" },
    { id: 5, name: "Cumple este mes", icon: "cake", desc: "Cumpleaños en junio · cuenta dinámica", count: 56, color: "var(--brand)" },
    { id: 6, name: "Quejas recientes", icon: "alert-triangle", desc: "Tag 'reclamo' en últimos 14 días", count: 11, color: "var(--danger)" },
  ];

  return (
    <div className="page">
      <Breadcrumbs actions={
        <button className="btn btn--primary btn--sm" onClick={() => setEditing(true)}><Icon name="plus" size={13} /> Nuevo segmento</button>
      } />
      <div className="page__body">
        <div className="page__head">
          <div>
            <div className="ttl">Segmentos</div>
            <div className="sub">Grupos dinámicos de contactos · se recalculan automáticamente para tus campañas</div>
          </div>
        </div>

        <div className="grid grid--3">
          {segments.map(s => (
            <div key={s.id} className="card" style={{ padding: 16 }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: 8, background: "var(--bg-surface-2)", color: s.color, display: "grid", placeItems: "center" }}>
                  <Icon name={s.icon} size={16} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{s.name}</div>
                  <div className="t-xs t-muted">{s.desc}</div>
                </div>
                <button className="btn btn--ghost btn--sm"><Icon name="more-horizontal" size={13} /></button>
              </div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 12, borderTop: "1px solid var(--border-subtle)" }}>
                <div>
                  <div style={{ fontSize: 22, fontWeight: 600, fontVariantNumeric: "tabular-nums", letterSpacing: "-0.01em" }}>{s.count.toLocaleString("es-PE")}</div>
                  <div className="t-xs t-muted">contactos</div>
                </div>
                <div style={{ display: "flex", gap: 4 }}>
                  <button className="btn btn--ghost btn--sm" title="Ver contactos"><Icon name="eye" size={13} /></button>
                  <button className="btn btn--ghost btn--sm" title="Editar"><Icon name="edit-3" size={13} /></button>
                  <button className="btn btn--primary btn--sm"><Icon name="megaphone" size={12} /> Campaña</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Builder preview */}
        <div className="card">
          <div className="card__head">
            <div>
              <div className="card__title">Constructor de segmentos</div>
              <div className="card__sub">Encadena condiciones para definir un grupo de contactos</div>
            </div>
          </div>
          <div className="card__body">
            <SegmentBuilder />
          </div>
        </div>
      </div>
    </div>
  );
};

const SegmentBuilder = () => {
  const [conds, setConds] = React.useState([
    { field: "tag", op: "is", value: "vip", join: null },
    { field: "last_interaction", op: "within", value: "30 días", join: "AND" },
    { field: "city", op: "is", value: "Lima", join: "AND" },
  ]);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div style={{ padding: 14, background: "var(--bg-surface-2)", borderRadius: 10, border: "1px dashed var(--border-strong)" }}>
        <div style={{ fontSize: 12, color: "var(--fg-tertiary)", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.05em" }}>Encuentra contactos donde…</div>
        {conds.map((c, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
            {c.join && <span className="badge badge--brand t-mono" style={{ fontSize: 10, padding: "3px 10px", fontWeight: 700 }}>{c.join}</span>}
            {!c.join && <span style={{ display: "inline-block", width: 40 }}></span>}
            <select className="input" defaultValue={c.field} style={{ width: 160 }}>
              <option value="tag">Tag</option>
              <option value="last_interaction">Última interacción</option>
              <option value="city">Ciudad</option>
              <option value="msgs">Mensajes totales</option>
              <option value="segment">Segmento</option>
              <option value="birthday">Cumpleaños</option>
            </select>
            <select className="input" defaultValue={c.op} style={{ width: 130 }}>
              <option value="is">es</option>
              <option value="is_not">no es</option>
              <option value="contains">contiene</option>
              <option value="within">en los últimos</option>
              <option value="gt">mayor que</option>
              <option value="lt">menor que</option>
            </select>
            <input className="input" defaultValue={c.value} style={{ flex: 1 }} />
            <button className="btn btn--ghost btn--icon"><Icon name="x" size={14} /></button>
          </div>
        ))}
        <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
          <button className="btn btn--secondary btn--sm"><Icon name="plus" size={12} /> Añadir condición</button>
          <button className="btn btn--ghost btn--sm"><Icon name="layers" size={12} /> Añadir grupo</button>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: 14, background: "var(--brand-soft)", borderRadius: 10, border: "1px solid var(--brand-soft-2)" }}>
        <Icon name="users" size={20} style={{ color: "var(--brand-active)" }} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "var(--brand-active)" }}>118 contactos coinciden</div>
          <div className="t-xs" style={{ color: "var(--brand-active)", opacity: 0.8 }}>El segmento se actualiza automáticamente cada hora</div>
        </div>
        <button className="btn btn--secondary btn--sm"><Icon name="eye" size={12} /> Ver contactos</button>
        <button className="btn btn--primary btn--sm"><Icon name="save" size={12} /> Guardar segmento</button>
      </div>
    </div>
  );
};

export { AdminSegments }
