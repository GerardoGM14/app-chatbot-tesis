// @ts-nocheck
import React from 'react'
import { Icon } from '@/lib/icons'
import { useRouter } from '@/lib/router'

const Breadcrumbs = ({ actions }) => {
  const { path, navigate } = useRouter();
  let crumbs = window.BREADCRUMB_MAP[path];
  if (!crumbs) {
    // Try matching dynamic patterns
    const parts = path.split("/").filter(Boolean);
    crumbs = parts.map(p => [p.charAt(0).toUpperCase() + p.slice(1)]);
  }
  return (
    <div className="app-shell__crumbs">
      <Icon name="home" size={13} style={{ color: "var(--fg-muted)" }} />
      <nav className="bc">
        {crumbs.map(([label, href], i) => {
          const isLast = i === crumbs.length - 1;
          return (
            <React.Fragment key={i}>
              {i > 0 && <Icon name="chevron-right" size={12} className="sep" />}
              {isLast || !href
                ? <span className={isLast ? "current" : ""}>{label}</span>
                : <a onClick={() => navigate(href)} style={{ cursor: "pointer" }}>{label}</a>}
            </React.Fragment>
          );
        })}
      </nav>
      {actions && <div className="bc__actions">{actions}</div>}
    </div>
  );
};

export { Breadcrumbs }
