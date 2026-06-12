// @ts-nocheck
import React from 'react'
import { Icon } from '@/lib/icons'
import { useRouter } from '@/lib/router'
import { useSidebar } from '@/lib/sidebar-context'

const Sidebar = ({ role }) => {
  const { path, navigate } = useRouter();
  const { collapsed, toggle } = useSidebar();
  const sections = (window.NAV && window.NAV[role]) || [];
  const meta = (window.ROLE_META && window.ROLE_META[role]) || {};
  const [botOn, setBotOn] = React.useState(true);

  return (
    <aside className="app-shell__sidebar">
      <div className="sb__brand">
        <div className="sb__brand-mark" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 4 L8 12 L4 20" />
            <path d="M12 4 L16 12 L12 20" />
            <path d="M20 4 L20 20" />
          </svg>
        </div>
        {!collapsed && <div className="sb__brand-name">Quipu</div>}
        {!collapsed && <div className="sb__brand-tag">v0.4</div>}
        <button
          className="sb__toggle"
          onClick={toggle}
          title={collapsed ? "Expandir sidebar" : "Colapsar sidebar"}
          aria-label={collapsed ? "Expandir sidebar" : "Colapsar sidebar"}
        >
          <Icon name={collapsed ? "chevron-right" : "chevron-left"} size={14} />
        </button>
      </div>

      <div className={"sb__role-pill role--" + (meta.color || "admin")}>
        <span className="dot"></span>
        <div style={{ lineHeight: 1.15, flex: 1, minWidth: 0 }}>
          <div style={{ color: "var(--fg-on-dark)", fontSize: 12.5, fontWeight: 500 }} className="truncate">{meta.label}</div>
          <div style={{ color: "var(--fg-on-dark-muted)", fontSize: 10.5 }} className="truncate">{meta.description}</div>
        </div>
      </div>

      <nav className="sb__nav">
        {sections.map((sec, i) => (
          <div key={i}>
            <div className="sb__section-label">{collapsed ? "·" : sec.section}</div>
            {sec.items.map((it) => {
              const active = path === it.path || path.startsWith(it.path + "/");
              return (
                <div
                  key={it.path}
                  className={"sb__item" + (active ? " is-active" : "")}
                  onClick={() => navigate(it.path)}
                  data-tooltip={it.label}
                  title={collapsed ? it.label : undefined}
                >
                  <Icon name={it.icon} size={16} className="icn" />
                  <span className="label">{it.label}</span>
                  {it.badge && <span className="badge">{it.badge}</span>}
                </div>
              );
            })}
          </div>
        ))}
      </nav>

      {role !== "superadmin" && (
        <div className="sb__footer">
          <div className={"sb__bot-status" + (botOn ? "" : " is-off")} onClick={() => setBotOn(!botOn)} title={collapsed ? (botOn ? "Bot activo" : "Bot desactivado") : undefined}>
            <div className="ring">
              <Icon name={botOn ? "bot" : "power-off"} size={14} />
            </div>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div className="lbl">Bot</div>
              <div className="val">{botOn ? "Activo" : "Desactivado"}</div>
            </div>
            <span className="pulse"></span>
          </div>
        </div>
      )}
    </aside>
  );
};

export { Sidebar }
