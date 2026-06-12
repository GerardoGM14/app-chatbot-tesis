// @ts-nocheck
import React from 'react'
import { Icon } from '@/lib/icons'
import { useRouter } from '@/lib/router'

const Login = () => {
  const { navigate } = useRouter();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPwd, setShowPwd] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [remember, setRemember] = React.useState(true);

  const onSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      // Detección de rol por dominio del email — simulado
      if (email.includes("super")) navigate("/superadmin/dashboard");
      else if (email.includes("worker") || email.includes("agente")) navigate("/worker/inbox");
      else navigate("/admin/dashboard");
    }, 800);
  };

  const quickLogin = (role) => {
    const presets = {
      superadmin: "juan.carrasco@quipu.io",
      admin: "renzo@bodegasdoncarlos.pe",
      worker: "maria.lopez@bodegasdoncarlos.pe",
    };
    setEmail(presets[role]);
    setPassword("••••••••••");
    setTimeout(() => {
      if (role === "superadmin") navigate("/superadmin/dashboard");
      if (role === "admin") navigate("/admin/dashboard");
      if (role === "worker") navigate("/worker/inbox");
    }, 250);
  };

  return (
    <div style={{ minHeight: "100vh", display: "grid", gridTemplateColumns: "1fr 1fr", background: "var(--bg-surface)" }}>
      {/* Left — form */}
      <div style={{ display: "flex", flexDirection: "column", padding: "32px 48px", minHeight: "100vh" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div className="sb__brand-mark" style={{ width: 32, height: 32, background: "var(--brand)", borderRadius: 8 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4 L8 12 L4 20" />
              <path d="M12 4 L16 12 L12 20" />
              <path d="M20 4 L20 20" />
            </svg>
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 16, letterSpacing: "-0.01em" }}>Quipu</div>
            <div style={{ fontSize: 11, color: "var(--fg-tertiary)" }}>Plataforma de bots WhatsApp</div>
          </div>
        </div>

        <div style={{ flex: 1, display: "flex", alignItems: "center" }}>
          <div style={{ width: "100%", maxWidth: 380, margin: "0 auto" }}>
            <div style={{ marginBottom: 28 }}>
              <h1 className="t-h1" style={{ marginBottom: 8 }}>Inicia sesión</h1>
              <p className="t-sm t-muted">Ingresa con tu cuenta corporativa. Detectaremos tu rol automáticamente.</p>
            </div>

            <form onSubmit={onSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div className="field">
                <label className="field__label">Correo electrónico</label>
                <input className="input input--lg" type="email" placeholder="tucorreo@empresa.com" value={email} onChange={e => setEmail(e.target.value)} required autoComplete="email" />
              </div>

              <div className="field">
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <label className="field__label">Contraseña</label>
                  <a onClick={() => navigate("/forgot-password")} style={{ fontSize: 11.5, color: "var(--brand)", cursor: "pointer", fontWeight: 500 }}>¿La olvidaste?</a>
                </div>
                <div style={{ position: "relative" }}>
                  <input className="input input--lg" type={showPwd ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} required autoComplete="current-password" style={{ paddingRight: 38 }} />
                  <button type="button" onClick={() => setShowPwd(!showPwd)} style={{ position: "absolute", right: 8, top: "50%", transform: "translateY(-50%)", padding: 6, color: "var(--fg-tertiary)", borderRadius: 6 }}>
                    <Icon name={showPwd ? "eye-off" : "eye"} size={15} />
                  </button>
                </div>
              </div>

              <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12.5, color: "var(--fg-secondary)", cursor: "pointer", marginTop: 4 }}>
                <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} style={{ accentColor: "var(--brand)" }} />
                Mantener sesión iniciada en este dispositivo
              </label>

              <button type="submit" className="btn btn--primary btn--lg btn--block" disabled={loading} style={{ marginTop: 8 }}>
                {loading
                  ? (<><Icon name="loader-2" size={15} style={{ animation: "spin 0.9s linear infinite" }} /> Verificando…</>)
                  : (<>Iniciar sesión <Icon name="arrow-right" size={15} /></>)}
              </button>

              <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "16px 0 8px" }}>
                <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
                <span style={{ fontSize: 11, color: "var(--fg-tertiary)", textTransform: "uppercase", letterSpacing: "0.06em" }}>Demo</span>
                <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
                <button type="button" className="btn btn--secondary btn--sm" onClick={() => quickLogin("superadmin")}>
                  <Icon name="shield" size={13} /> Super
                </button>
                <button type="button" className="btn btn--secondary btn--sm" onClick={() => quickLogin("admin")}>
                  <Icon name="user-cog" size={13} /> Admin
                </button>
                <button type="button" className="btn btn--secondary btn--sm" onClick={() => quickLogin("worker")}>
                  <Icon name="headset" size={13} /> Agente
                </button>
              </div>
            </form>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 11.5, color: "var(--fg-tertiary)" }}>
          <Icon name="shield-check" size={13} />
          <span>Conexión segura · 2FA disponible · Cumple OWASP ASVS L2</span>
          <span style={{ marginLeft: "auto" }}>© 2026 Quipu · v0.4.1</span>
        </div>
      </div>

      {/* Right — visual */}
      <div style={{ background: "var(--bg-inverse)", position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", padding: 48 }}>
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 70% 30%, rgba(255,107,26,0.15), transparent 50%), radial-gradient(circle at 20% 80%, rgba(255,107,26,0.08), transparent 40%)" }} />

        {/* Decorative quipu strands */}
        <svg viewBox="0 0 400 600" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.18 }} aria-hidden="true">
          <defs>
            <linearGradient id="strand-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FF6B1A" />
              <stop offset="100%" stopColor="#FF6B1A" stopOpacity="0" />
            </linearGradient>
          </defs>
          <line x1="40" y1="0" x2="40" y2="600" stroke="url(#strand-grad)" strokeWidth="0.5" />
          <line x1="100" y1="0" x2="100" y2="600" stroke="url(#strand-grad)" strokeWidth="0.5" />
          <line x1="160" y1="0" x2="160" y2="600" stroke="url(#strand-grad)" strokeWidth="0.5" />
          <line x1="220" y1="0" x2="220" y2="600" stroke="url(#strand-grad)" strokeWidth="0.5" />
          <line x1="280" y1="0" x2="280" y2="600" stroke="url(#strand-grad)" strokeWidth="0.5" />
          <line x1="340" y1="0" x2="340" y2="600" stroke="url(#strand-grad)" strokeWidth="0.5" />
        </svg>

        <div style={{ position: "relative", zIndex: 1, maxWidth: 380, color: "var(--fg-on-dark)" }}>
          {/* Chat preview card */}
          <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: 20, backdropFilter: "blur(8px)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14, paddingBottom: 14, borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
              <div style={{ width: 32, height: 32, borderRadius: "50%", background: "var(--brand)", display: "grid", placeItems: "center" }}>
                <Icon name="bot" size={16} color="white" />
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 500 }}>Bot · Bodegas Don Carlos</div>
                <div style={{ fontSize: 11, color: "var(--fg-on-dark-muted)", display: "flex", alignItems: "center", gap: 5 }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#4ADE80" }}></span> En línea
                </div>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ background: "rgba(255,255,255,0.06)", padding: "8px 12px", borderRadius: "8px 8px 8px 2px", fontSize: 13, maxWidth: "80%" }}>Hola, ¿tienen delivery a Surco?</div>
              <div style={{ background: "var(--brand)", color: "white", padding: "8px 12px", borderRadius: "8px 8px 2px 8px", fontSize: 13, alignSelf: "flex-end", maxWidth: "80%" }}>¡Sí! Hacemos delivery a Surco de 9am a 10pm. ¿Te muestro el catálogo?</div>
              <div style={{ background: "rgba(255,255,255,0.06)", padding: "8px 12px", borderRadius: "8px 8px 8px 2px", fontSize: 13, maxWidth: "80%" }}>Sí porfa</div>
              <div style={{ display: "flex", gap: 4, alignItems: "center", padding: "8px 12px", background: "var(--brand)", color: "white", borderRadius: "8px 8px 2px 8px", alignSelf: "flex-end", fontSize: 13 }}>
                <span style={{ width: 4, height: 4, borderRadius: "50%", background: "white", animation: "typing 1.4s infinite", animationDelay: "0s" }}></span>
                <span style={{ width: 4, height: 4, borderRadius: "50%", background: "white", animation: "typing 1.4s infinite", animationDelay: "0.2s" }}></span>
                <span style={{ width: 4, height: 4, borderRadius: "50%", background: "white", animation: "typing 1.4s infinite", animationDelay: "0.4s" }}></span>
              </div>
            </div>
          </div>

          <div style={{ marginTop: 32 }}>
            <h2 style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.01em", marginBottom: 10 }}>Conversaciones que <span style={{ color: "var(--brand)" }}>no duermen</span>.</h2>
            <p style={{ fontSize: 13.5, color: "var(--fg-on-dark-muted)", lineHeight: 1.5 }}>Conecta WhatsApp Business, diseña flujos, lanza campañas y atiende clientes. Todo en una sola plataforma multi-tenant.</p>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 28 }}>
            {[
              { label: "Empresas activas", value: "127" },
              { label: "Mensajes/mes", value: "2.4M" },
              { label: "Uptime", value: "99.9%" },
            ].map(s => (
              <div key={s.label}>
                <div style={{ fontSize: 18, fontWeight: 600, fontFamily: "var(--font-mono)" }}>{s.value}</div>
                <div style={{ fontSize: 10.5, color: "var(--fg-on-dark-muted)", textTransform: "uppercase", letterSpacing: "0.06em" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes typing { 0%, 60%, 100% { opacity: 0.3; transform: translateY(0); } 30% { opacity: 1; transform: translateY(-2px); } }
      `}</style>
    </div>
  );
};

export { Login }
