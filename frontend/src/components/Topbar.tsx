// @ts-nocheck
import React from 'react'
import { Icon } from '@/lib/icons'
import { useRouter } from '@/lib/router'
import { AnimatedMount } from '@/components/AnimatedMount'

const Topbar = ({ role }) => {
  const { navigate } = useRouter();
  const [roleMenuOpen, setRoleMenuOpen] = React.useState(false);
  const [userMenuOpen, setUserMenuOpen] = React.useState(false);
  const [openModal, setOpenModal] = React.useState(null); // "notifications" | "help" | "shortcuts" | "language"
  const [darkMode, setDarkMode] = React.useState(() => {
    try { return localStorage.getItem("quipu.dark") === "1"; } catch { return false; }
  });
  const [language, setLanguage] = React.useState(() => {
    try { return localStorage.getItem("quipu.lang") || "es-PE"; } catch { return "es-PE"; }
  });

  // Apply / persist dark mode
  React.useEffect(() => {
    document.body.classList.toggle("dark", darkMode);
    try { localStorage.setItem("quipu.dark", darkMode ? "1" : "0"); } catch {}
  }, [darkMode]);
  React.useEffect(() => {
    try { localStorage.setItem("quipu.lang", language); } catch {}
  }, [language]);

  const roleMeta = window.ROLE_META[role] || {};

  // Close menus on outside click
  React.useEffect(() => {
    const onClick = e => {
      if (!e.target.closest("[data-menu-root]")) {
        setUserMenuOpen(false);
        setRoleMenuOpen(false);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // ⌘ / shortcut for keyboard helper, ? shortcut, ⌘K focuses search
  React.useEffect(() => {
    const onKey = e => {
      if ((e.metaKey || e.ctrlKey) && e.key === "/") { e.preventDefault(); setOpenModal("shortcuts"); }
      else if (e.key === "?" && !e.target.closest("input, textarea")) { e.preventDefault(); setOpenModal("shortcuts"); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const langLabel = ({ "es-PE": "Español (Perú)", "es": "Español neutro", "en": "English", "pt-BR": "Português" })[language];

  const user = role === "superadmin"
    ? { name: "Juan Carrasco", email: "juan.carrasco@quipu.io", initials: "JC", profilePath: "/superadmin/settings" }
    : role === "worker"
    ? { name: "María López", email: "maria.lopez@bodegasdoncarlos.pe", initials: "ML", profilePath: "/worker/profile" }
    : { name: "Renzo Vega", email: "renzo@bodegasdoncarlos.pe", initials: "RV", profilePath: "/admin/settings" };

  return (
    <header className="app-shell__topbar">
      <div className="tb">
        {role === "admin" && (
          <button className="tb__tenant" onClick={() => setRoleMenuOpen(false)}>
            <div className="img">BC</div>
            <span className="name">Bodegas Don Carlos</span>
            <Icon name="chevrons-up-down" size={13} className="chev" />
          </button>
        )}

        <div className="tb__search">
          <Icon name="search" size={14} style={{ color: "var(--fg-tertiary)" }} />
          <input placeholder={role === "worker" ? "Buscar conversaciones, contactos…" : "Buscar en Quipu…"} />
          <kbd>⌘K</kbd>
        </div>

        <div className="tb__right">
          {/* Role switcher (demo only — para que el usuario pueda navegar entre roles) */}
          <div style={{ position: "relative" }} data-menu-root>
            <button className="tb__icon-btn" title="Cambiar de rol (demo)" onClick={e => { e.stopPropagation(); setRoleMenuOpen(!roleMenuOpen); setUserMenuOpen(false); }} style={{ width: "auto", padding: "0 8px", gap: 6, display: "flex", alignItems: "center", fontSize: 11.5, color: "var(--fg-tertiary)" }}>
              <Icon name="refresh-cw" size={12} />
              Demo
            </button>
            {roleMenuOpen && (
              <div style={{ position: "absolute", top: 38, right: 0, background: "white", borderRadius: 10, boxShadow: "var(--shadow-lg)", border: "1px solid var(--border)", width: 220, padding: 6, zIndex: 50 }}>
                <div style={{ padding: "8px 10px", fontSize: 11, color: "var(--fg-tertiary)", textTransform: "uppercase", letterSpacing: "0.04em" }}>Ver como</div>
                {[
                  { id: "superadmin", label: "Superadmin", path: "/superadmin/dashboard", icon: "shield" },
                  { id: "admin", label: "Admin (tenant)", path: "/admin/dashboard", icon: "user-cog" },
                  { id: "worker", label: "Trabajador", path: "/worker/inbox", icon: "headset" },
                ].map(r => (
                  <button key={r.id} onClick={() => { navigate(r.path); setRoleMenuOpen(false); }} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", width: "100%", borderRadius: 6, textAlign: "left", background: role === r.id ? "var(--bg-surface-2)" : "transparent", fontSize: 13 }}>
                    <Icon name={r.icon} size={14} style={{ color: "var(--fg-tertiary)" }} />
                    {r.label}
                    {role === r.id && <Icon name="check" size={13} style={{ marginLeft: "auto", color: "var(--brand)" }} />}
                  </button>
                ))}
                <div style={{ borderTop: "1px solid var(--border-subtle)", margin: "6px 0" }}></div>
                <button onClick={() => navigate("/login")} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", width: "100%", borderRadius: 6, textAlign: "left", fontSize: 13, color: "var(--fg-tertiary)" }}>
                  <Icon name="log-out" size={14} /> Volver a login
                </button>
              </div>
            )}
          </div>

          <button className="tb__icon-btn" title="Ayuda" onClick={() => setOpenModal("help")}>
            <Icon name="help-circle" size={16} />
          </button>
          <button className="tb__icon-btn" title="Notificaciones (3 sin leer)" onClick={() => setOpenModal("notifications")}>
            <Icon name="bell" size={16} />
            <span className="dot"></span>
          </button>
          <div className="tb__divider"></div>
          <div style={{ position: "relative" }} data-menu-root>
            <button className="tb__avatar" onClick={e => { e.stopPropagation(); setUserMenuOpen(!userMenuOpen); setRoleMenuOpen(false); }}>
              <div className="img">{user.initials}</div>
              <div className="meta">
                <div className="name">{user.name}</div>
                <div className="sub">{roleMeta.label}</div>
              </div>
              <Icon name="chevron-down" size={13} style={{ color: "var(--fg-muted)" }} />
            </button>
            {userMenuOpen && (
              <div style={{ position: "absolute", top: 46, right: 0, background: "white", borderRadius: 10, boxShadow: "var(--shadow-lg)", border: "1px solid var(--border)", width: 260, padding: 6, zIndex: 50 }}>
                <div style={{ padding: "10px 12px", borderBottom: "1px solid var(--border-subtle)", marginBottom: 4 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 36, height: 36, borderRadius: "50%", background: "var(--brand)", color: "white", display: "grid", placeItems: "center", fontSize: 13, fontWeight: 600 }}>{user.initials}</div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 600 }} className="truncate">{user.name}</div>
                      <div className="t-xs t-mono t-muted truncate">{user.email}</div>
                    </div>
                  </div>
                </div>
                <UserMenuItem icon="circle-user" label="Mi perfil" sub="Datos personales" onClick={() => { navigate(user.profilePath); setUserMenuOpen(false); }} />
                {role === "admin" && <UserMenuItem icon="building-2" label="Mi empresa" sub="Bodegas Don Carlos" onClick={() => { navigate("/admin/settings"); setUserMenuOpen(false); }} />}
                <UserMenuItem icon="bell" label="Notificaciones" badge="3" onClick={() => { setUserMenuOpen(false); setOpenModal("notifications"); }} />
                <UserMenuItem icon="shield-check" label="Seguridad y 2FA" onClick={() => { navigate(role === "admin" ? "/admin/settings" : user.profilePath); setUserMenuOpen(false); }} />
                <div style={{ borderTop: "1px solid var(--border-subtle)", margin: "4px 0" }}></div>
                <UserMenuItem icon={darkMode ? "sun" : "moon"} label="Modo oscuro" value={darkMode} onValueChange={setDarkMode} toggle />
                <UserMenuItem icon="languages" label="Idioma" sub={langLabel} onClick={() => { setUserMenuOpen(false); setOpenModal("language"); }} />
                <UserMenuItem icon="life-buoy" label="Ayuda y soporte" onClick={() => { setUserMenuOpen(false); setOpenModal("help"); }} />
                <UserMenuItem icon="keyboard" label="Atajos de teclado" kbd="⌘ /" onClick={() => { setUserMenuOpen(false); setOpenModal("shortcuts"); }} />
                <div style={{ borderTop: "1px solid var(--border-subtle)", margin: "4px 0" }}></div>
                <UserMenuItem icon="log-out" label="Cerrar sesión" danger onClick={() => { setUserMenuOpen(false); navigate("/login"); }} />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modales y drawers con animación simétrica de entrada/salida */}
      <AnimatedMount open={openModal === "notifications"} duration={200}>
        <NotificationsDrawer onClose={() => setOpenModal(null)} />
      </AnimatedMount>
      <AnimatedMount open={openModal === "help"} duration={200}>
        <HelpDrawer onClose={() => setOpenModal(null)} />
      </AnimatedMount>
      <AnimatedMount open={openModal === "shortcuts"} duration={200}>
        <ShortcutsModal onClose={() => setOpenModal(null)} />
      </AnimatedMount>
      <AnimatedMount open={openModal === "language"} duration={200}>
        <LanguageModal onClose={() => setOpenModal(null)} current={language} onSelect={setLanguage} />
      </AnimatedMount>
    </header>
  );
};

const UserMenuItem = ({ icon, label, sub, badge, kbd, toggle, value, onValueChange, danger, onClick }) => {
  return (
    <button onClick={() => { if (toggle) onValueChange(!value); else onClick && onClick(); }} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", width: "100%", borderRadius: 6, textAlign: "left", fontSize: 13, color: danger ? "var(--danger)" : "var(--fg-primary)" }}>
      <Icon name={icon} size={14} style={{ color: danger ? "var(--danger)" : "var(--fg-tertiary)", flexShrink: 0 }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ lineHeight: 1.2 }} className="truncate">{label}</div>
        {sub && <div className="t-xs t-muted truncate">{sub}</div>}
      </div>
      {badge && <span style={{ background: "var(--brand)", color: "white", borderRadius: 999, padding: "1px 7px", fontSize: 10, fontWeight: 600, fontFamily: "var(--font-mono)" }}>{badge}</span>}
      {kbd && <kbd style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--fg-tertiary)", padding: "2px 5px", borderRadius: 4, background: "var(--bg-surface-2)", border: "1px solid var(--border)" }}>{kbd}</kbd>}
      {toggle && <div className={"switch" + (value ? " is-on" : "")}></div>}
    </button>
  );
};

export { Topbar }
