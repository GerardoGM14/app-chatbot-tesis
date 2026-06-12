// @ts-nocheck
import React from 'react'
import { Icon } from '@/lib/icons'
import { useRouter } from '@/lib/router'

const PlaceholderPage = ({ title, sub, icon, sections, note }) => {
  return (
    <div className="page">
      <Breadcrumbs actions={
        <>
          <button className="btn btn--secondary btn--sm"><Icon name="settings-2" size={13} /> Opciones</button>
          <button className="btn btn--primary btn--sm"><Icon name="plus" size={13} /> Nuevo</button>
        </>
      } />
      <div className="page__body">
      <div className="page__head">
        <div>
          <div className="ttl">{title}</div>
          <div className="sub">{sub}</div>
        </div>
      </div>

      {note && (
        <div className="alert alert--info">
          <Icon name="construction" size={16} style={{ flexShrink: 0, marginTop: 1 }} />
          <div>
            <div className="alert__title">Pantalla en construcción</div>
            <div style={{ fontSize: 12.5 }}>{note}</div>
          </div>
        </div>
      )}

      {sections && (
        <div className="grid grid--3">
          {sections.map((s, i) => (
            <div key={i} className="card">
              <div className="card__body">
                <div style={{ width: 36, height: 36, borderRadius: 8, background: "var(--brand-soft)", color: "var(--brand-active)", display: "grid", placeItems: "center", marginBottom: 12 }}>
                  <Icon name={s.icon} size={16} />
                </div>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{s.title}</div>
                <div className="t-sm t-muted">{s.desc}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="card">
        <div className="empty" style={{ padding: "64px 24px" }}>
          <div className="empty__icon" style={{ width: 64, height: 64, background: "var(--brand-soft)", color: "var(--brand)" }}>
            <Icon name={icon} size={28} />
          </div>
          <div className="empty__title" style={{ fontSize: 17 }}>{title}</div>
          <div className="empty__sub">Esta vista se construirá en el siguiente turno con el detalle completo. Por ahora la navegación, sidebar, topbar y breadcrumbs ya funcionan.</div>
          <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
            <button className="btn btn--primary btn--sm"><Icon name="sparkles" size={13} /> Pedir esta pantalla</button>
            <button className="btn btn--secondary btn--sm"><Icon name="external-link" size={13} /> Ver mockup</button>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export { PlaceholderPage }
