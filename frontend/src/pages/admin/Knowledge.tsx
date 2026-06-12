// @ts-nocheck
import React from 'react'
import { Icon } from '@/lib/icons'
import { useRouter } from '@/lib/router'

const AdminKnowledge = () => {
  const [showAdd, setShowAdd] = React.useState(false);
  const [addType, setAddType] = React.useState("pdf");

  const docs = [
    { id: 1, title: "Catálogo completo 2026.pdf", type: "pdf", size: "2.4 MB", date: "hace 2 días", status: "ready", chunks: 142 },
    { id: 2, title: "Políticas de devolución", type: "text", size: "12 KB", date: "hace 1 semana", status: "ready", chunks: 8 },
    { id: 3, title: "FAQ: Delivery y cobertura", type: "faq", size: "—", date: "hace 1 semana", status: "ready", chunks: 24 },
    { id: 4, title: "Lista de precios mayoristas.xlsx", type: "spreadsheet", size: "84 KB", date: "ayer", status: "processing", chunks: 0 },
    { id: 5, title: "https://bodegasdoncarlos.pe/blog", type: "url", size: "scraped", date: "hace 3 días", status: "ready", chunks: 67 },
    { id: 6, title: "Manual de atención al cliente.docx", type: "doc", size: "180 KB", date: "hace 2 semanas", status: "ready", chunks: 32 },
    { id: 7, title: "FAQ: Métodos de pago", type: "faq", size: "—", date: "hace 2 semanas", status: "ready", chunks: 11 },
    { id: 8, title: "Datos legales de la empresa", type: "text", size: "4 KB", date: "hace 1 mes", status: "error", chunks: 0 },
  ];

  const iconFor = t => ({ pdf: "file-text", text: "type", faq: "help-circle", url: "link", doc: "file-text", spreadsheet: "sheet" }[t] || "file");

  return (
    <div className="page">
      <Breadcrumbs actions={
        <>
          <button className="btn btn--secondary btn--sm"><Icon name="refresh-cw" size={13} /> Re-indexar todo</button>
          <button className="btn btn--primary btn--sm" onClick={() => setShowAdd(true)}><Icon name="plus" size={13} /> Agregar documento</button>
        </>
      } />
      <div className="page__body">
        <div className="page__head">
          <div>
            <div className="ttl">Base de conocimiento</div>
            <div className="sub">Documentos que alimentan al bot vía RAG · embeddings con Gemini</div>
          </div>
        </div>

        {/* Usage bar */}
        <div className="card">
          <div className="card__body" style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ width: 48, height: 48, borderRadius: 10, background: "var(--brand-soft)", color: "var(--brand-active)", display: "grid", placeItems: "center" }}>
              <Icon name="database" size={20} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <div style={{ fontSize: 13.5, fontWeight: 500 }}>Almacenamiento usado</div>
                <div style={{ fontSize: 12.5, color: "var(--fg-tertiary)" }}>
                  <strong style={{ color: "var(--fg-primary)", fontFamily: "var(--font-mono)" }}>148 MB</strong> de <span className="t-mono">1 GB</span> · plan Profesional · S/ 149
                </div>
              </div>
              <div style={{ height: 8, background: "var(--bg-surface-2)", borderRadius: 999, overflow: "hidden" }}>
                <div style={{ width: "29.6%", height: "100%", background: "var(--brand)", borderRadius: 999 }} />
              </div>
              <div style={{ display: "flex", gap: 16, marginTop: 8, fontSize: 11.5, color: "var(--fg-tertiary)" }}>
                <span><Icon name="files" size={11} style={{ marginRight: 4 }} /> {docs.length} documentos</span>
                <span><Icon name="grid-3x3" size={11} style={{ marginRight: 4 }} /> {docs.reduce((s, d) => s + d.chunks, 0)} chunks</span>
                <span><Icon name="zap" size={11} style={{ marginRight: 4 }} /> Última indexación hace 2 horas</span>
              </div>
            </div>
            <button className="btn btn--secondary btn--sm"><Icon name="arrow-up-circle" size={13} /> Ampliar plan</button>
          </div>
        </div>

        {/* Toolbar */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 10px", borderRadius: 8, background: "white", border: "1px solid var(--border)", flex: "0 0 320px" }}>
            <Icon name="search" size={13} style={{ color: "var(--fg-tertiary)" }} />
            <input placeholder="Buscar en documentos…" style={{ border: "none", outline: "none", background: "transparent", fontSize: 13, width: "100%" }} />
          </div>
          <button className="btn btn--secondary btn--sm"><Icon name="file-text" size={12} /> Tipo</button>
          <button className="btn btn--secondary btn--sm"><Icon name="check-circle-2" size={12} /> Estado</button>
        </div>

        {/* Docs grid */}
        <div className="grid grid--3">
          {docs.map(d => (
            <div key={d.id} className="card" style={{ padding: 14, display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: 8, background: d.status === "error" ? "var(--danger-soft)" : d.status === "processing" ? "var(--warning-soft)" : "var(--brand-soft)", color: d.status === "error" ? "var(--danger)" : d.status === "processing" ? "var(--warning-fg)" : "var(--brand-active)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                  <Icon name={iconFor(d.type)} size={18} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 500, lineHeight: 1.3, wordBreak: "break-word" }}>{d.title}</div>
                  <div className="t-xs t-muted t-mono" style={{ marginTop: 2 }}>{d.type.toUpperCase()} · {d.size}</div>
                </div>
                <button className="btn btn--ghost btn--sm" style={{ padding: 4 }}><Icon name="more-horizontal" size={14} /></button>
              </div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 10, borderTop: "1px solid var(--border-subtle)" }}>
                <div>
                  {d.status === "ready" && <span className="badge badge--success"><Icon name="check" size={10} /> Indexado · {d.chunks} chunks</span>}
                  {d.status === "processing" && <span className="badge badge--warning"><Icon name="loader-2" size={10} style={{ animation: "spin 1s linear infinite" }} /> Procesando</span>}
                  {d.status === "error" && <span className="badge badge--danger"><Icon name="alert-circle" size={10} /> Error · reintentar</span>}
                </div>
                <div className="t-xs t-muted">{d.date}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showAdd && (
        <>
          <div className="modal__overlay" onClick={() => setShowAdd(false)}></div>
          <div className="modal modal--lg" style={{ position: "fixed", top: "50%", left: "50%", transform: "translate(-50%, -50%)", zIndex: 81 }}>
            <div className="modal__head">
              <div className="modal__title">Agregar documento</div>
              <button className="modal__close" onClick={() => setShowAdd(false)}><Icon name="x" size={16} /></button>
            </div>
            <div className="modal__body">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8, marginBottom: 18 }}>
                {[
                  { id: "pdf", label: "Subir PDF/DOC", icon: "upload-cloud" },
                  { id: "text", label: "Pegar texto", icon: "type" },
                  { id: "faq", label: "FAQ Q/R", icon: "help-circle" },
                  { id: "url", label: "URL/Web", icon: "link" },
                ].map(t => (
                  <button key={t.id} onClick={() => setAddType(t.id)} className="card" style={{ padding: 14, textAlign: "center", border: addType === t.id ? "2px solid var(--brand)" : "1px solid var(--border)", background: addType === t.id ? "var(--brand-soft)" : "white", cursor: "pointer" }}>
                    <Icon name={t.icon} size={20} style={{ color: addType === t.id ? "var(--brand-active)" : "var(--fg-tertiary)", marginBottom: 6 }} />
                    <div style={{ fontSize: 12, fontWeight: 500 }}>{t.label}</div>
                  </button>
                ))}
              </div>

              {addType === "pdf" && (
                <div style={{ border: "2px dashed var(--border-strong)", borderRadius: 12, padding: 36, textAlign: "center", background: "var(--bg-surface-2)" }}>
                  <Icon name="upload-cloud" size={36} style={{ color: "var(--fg-tertiary)", marginBottom: 8 }} />
                  <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 4 }}>Arrastra tu archivo aquí</div>
                  <div className="t-xs t-muted" style={{ marginBottom: 12 }}>PDF, DOCX, XLSX, TXT · máx 20 MB por archivo</div>
                  <button className="btn btn--primary btn--sm"><Icon name="folder-open" size={13} /> Seleccionar archivo</button>
                </div>
              )}
              {addType === "text" && (
                <div className="field">
                  <label className="field__label">Pega el contenido</label>
                  <textarea className="input" rows={8} placeholder="Información sobre productos, políticas, FAQ…" />
                </div>
              )}
              {addType === "faq" && (
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <div className="field"><label className="field__label">Pregunta</label><input className="input" placeholder="¿Hacen delivery a Surco?" /></div>
                  <div className="field"><label className="field__label">Respuesta</label><textarea className="input" rows={4} placeholder="Sí, hacemos delivery a todo Lima Metropolitana de 9am a 10pm…" /></div>
                </div>
              )}
              {addType === "url" && (
                <div className="field">
                  <label className="field__label">URL a indexar</label>
                  <input className="input" placeholder="https://miempresa.com/preguntas-frecuentes" />
                  <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, color: "var(--fg-secondary)", marginTop: 8 }}>
                    <input type="checkbox" defaultChecked style={{ accentColor: "var(--brand)" }} /> Re-scrapear automáticamente cada 7 días
                  </label>
                </div>
              )}
            </div>
            <div className="modal__foot">
              <button className="btn btn--ghost" onClick={() => setShowAdd(false)}>Cancelar</button>
              <button className="btn btn--primary" onClick={() => setShowAdd(false)}><Icon name="sparkles" size={13} /> Procesar e indexar</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export { AdminKnowledge }
