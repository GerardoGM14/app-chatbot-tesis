// @ts-nocheck
import React from 'react'
import { Icon } from '@/lib/icons'
import { useRouter } from '@/lib/router'

const AdminFlows = () => {
  const { navigate } = useRouter();
  const flows = [
    { id: 1, name: "Bienvenida nuevo contacto",     state: "published", lastEdit: "hace 2 días",  author: "Renzo Vega",   blocks: 12, runs: 1842, color: "var(--brand)" },
    { id: 2, name: "Captura de leads (interesados)", state: "published", lastEdit: "hace 1 semana", author: "Patricia R.", blocks: 8,  runs: 642,  color: "var(--info)" },
    { id: 3, name: "Calificación de reclamos",       state: "published", lastEdit: "hace 3 días",  author: "María López",  blocks: 14, runs: 287,  color: "var(--warning)" },
    { id: 4, name: "Reactivación inactivos",         state: "draft",     lastEdit: "ayer",          author: "Renzo Vega",   blocks: 6,  runs: 0,    color: "var(--fg-tertiary)" },
    { id: 5, name: "Encuesta NPS post-venta",        state: "published", lastEdit: "hace 2 sem.",   author: "Patricia R.", blocks: 5,  runs: 856,  color: "var(--success)" },
    { id: 6, name: "Catálogo interactivo",           state: "draft",     lastEdit: "hace 5 días",  author: "Renzo Vega",   blocks: 22, runs: 0,    color: "var(--fg-tertiary)" },
  ];

  return (
    <div className="page">
      <Breadcrumbs actions={
        <>
          <button className="btn btn--secondary btn--sm"><Icon name="import" size={13} /> Importar flujo</button>
          <button className="btn btn--primary btn--sm" onClick={() => navigate("/admin/flows/1/edit")}><Icon name="plus" size={13} /> Nuevo flujo</button>
        </>
      } />
      <div className="page__body">
        <div className="page__head">
          <div>
            <div className="ttl">Flujos conversacionales</div>
            <div className="sub">Diseña conversaciones automatizadas con bloques · drag & drop</div>
          </div>
        </div>

        <div className="grid grid--3">
          {flows.map(f => (
            <div key={f.id} className="card" style={{ padding: 16, cursor: "pointer" }} onClick={() => navigate("/admin/flows/" + f.id + "/edit")}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 14 }}>
                <div style={{ width: 40, height: 40, borderRadius: 8, background: "var(--bg-surface-2)", color: f.color, display: "grid", placeItems: "center" }}>
                  <Icon name="git-branch" size={18} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 2 }}>{f.name}</div>
                  <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                    {f.state === "published"
                      ? <span className="badge badge--success"><span className="dot"></span> Publicado</span>
                      : <span className="badge badge--neutral"><Icon name="edit-3" size={10} /> Borrador</span>}
                  </div>
                </div>
                <button className="btn btn--ghost btn--sm" onClick={e => e.stopPropagation()}><Icon name="more-horizontal" size={14} /></button>
              </div>

              {/* Mini flow preview */}
              <div style={{ display: "flex", alignItems: "center", gap: 4, padding: "10px 0", height: 36 }}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <React.Fragment key={i}>
                    <div style={{ width: 14, height: 14, borderRadius: 4, background: i === 0 ? "var(--brand)" : i === 4 ? "var(--success)" : "var(--bg-surface-3)", flexShrink: 0 }}></div>
                    {i < 4 && <div style={{ flex: 1, height: 1, background: "var(--border-strong)" }}></div>}
                  </React.Fragment>
                ))}
              </div>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 10, borderTop: "1px solid var(--border-subtle)", fontSize: 11.5, color: "var(--fg-tertiary)" }}>
                <span><Icon name="box" size={11} style={{ marginRight: 3 }} /> {f.blocks} bloques</span>
                <span><Icon name="zap" size={11} style={{ marginRight: 3 }} /> {f.runs.toLocaleString("es-PE")} ejecuciones</span>
                <span>{f.lastEdit}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export { AdminFlows }
