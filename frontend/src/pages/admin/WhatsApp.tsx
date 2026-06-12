// @ts-nocheck
import React from 'react'
import { toast } from 'sonner'
import { Icon } from '@/lib/icons'
import { useRouter } from '@/lib/router'
import { useBot } from '@/hooks/useBot'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'

const AdminWhatsApp = () => {
  const { navigate } = useRouter();
  const { bot, generateQr, simulateScan, disconnect } = useBot();
  const status = bot.whatsapp.status;

  // Mapeo: status de localStorage → estados visuales del prototipo
  const visualState =
    status === 'disconnected' ? 'showing-qr' :
    status === 'awaiting_qr' ? 'showing-qr' :
    status === 'connecting' ? 'connecting' :
    status === 'connected' ? 'connected' : 'showing-qr';

  // Si está disconnected al cargar, generamos un QR automáticamente
  React.useEffect(() => {
    if (status === 'disconnected') generateQr();
  }, [status, generateQr]);

  const [countdown, setCountdown] = React.useState(60);
  const [confirmDisconnect, setConfirmDisconnect] = React.useState(false);

  // Countdown solo activo mientras esperamos escaneo
  React.useEffect(() => {
    if (visualState !== 'showing-qr') return;
    if (countdown <= 0) {
      generateQr();
      setCountdown(60);
      toast.info('QR regenerado por expiración');
      return;
    }
    const t = setTimeout(() => setCountdown(c => c - 1), 1000);
    return () => clearTimeout(t);
  }, [visualState, countdown, generateQr]);

  const handleRegenerate = () => {
    generateQr();
    setCountdown(60);
    toast.success('Nuevo código QR generado');
  };

  const handleSimulateScan = () => {
    simulateScan();
    // Mostramos toast cuando termine la conexión simulada
    setTimeout(() => {
      toast.success('WhatsApp conectado correctamente', {
        description: 'Tu bot ya puede enviar y recibir mensajes',
      });
    }, 1500);
  };

  const handleDisconnect = () => {
    setConfirmDisconnect(false);
    disconnect();
    setCountdown(60);
    toast.success('WhatsApp desconectado', {
      description: 'Genera un nuevo QR cuando quieras volver a vincular',
    });
  };

  const connectedTimeAgo = bot.whatsapp.connectedAt
    ? timeAgo(new Date(bot.whatsapp.connectedAt))
    : 'recién';

  return (
    <div className="page">
      <Breadcrumbs />
      <div className="page__body">

      <div className="page__head">
        <div>
          <div className="ttl">Conexión de WhatsApp</div>
          <div className="sub">Vincula el WhatsApp Business de tu empresa para que el bot pueda enviar y recibir mensajes.</div>
        </div>
        <div className="actions">
          <button className="btn btn--secondary btn--sm"><Icon name="book-open" size={13} /> Ver guía</button>
          <button className="btn btn--secondary btn--sm"><Icon name="message-circle-question" size={13} /> Soporte</button>
        </div>
      </div>

      <div className="grid" style={{ gridTemplateColumns: "1.1fr 1fr" }}>
        <div className="card" style={{ minHeight: 460, display: "flex", flexDirection: "column" }}>
          {visualState === "showing-qr" && (
            <div style={{ padding: 28, display: "flex", flexDirection: "column", alignItems: "center", flex: 1, justifyContent: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "4px 10px", background: "var(--brand-soft)", color: "var(--brand-active)", borderRadius: 999, fontSize: 12, fontWeight: 500, marginBottom: 18 }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--brand)" }} className="pulse-dot"></span>
                Esperando escaneo · expira en <span className="t-mono">{String(countdown).padStart(2, "0")}s</span>
              </div>
              <div style={{ position: "relative", padding: 16, background: "white", border: "1px solid var(--border)", borderRadius: 16, boxShadow: "var(--shadow-sm)" }}>
                <FakeQR seed={bot.whatsapp.qrCode || 'default'} />
                <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", pointerEvents: "none" }}>
                  <div style={{ width: 56, height: 56, borderRadius: 14, background: "white", border: "2px solid var(--border)", display: "grid", placeItems: "center", boxShadow: "var(--shadow-md)" }}>
                    <div style={{ width: 28, height: 28, borderRadius: 6, background: "#25D366", display: "grid", placeItems: "center" }}>
                      <Icon name="message-circle" size={16} color="white" />
                    </div>
                  </div>
                </div>
              </div>
              <button onClick={handleSimulateScan} style={{ marginTop: 16, fontSize: 11, color: "var(--fg-tertiary)", padding: "4px 10px", border: "1px dashed var(--border-strong)", borderRadius: 999 }} title="Solo demo: simula el escaneo">
                <Icon name="hand-metal" size={11} style={{ marginRight: 4 }} /> Simular escaneo (demo)
              </button>
              <button className="btn btn--ghost btn--sm" onClick={handleRegenerate} style={{ marginTop: 12 }}>
                <Icon name="refresh-cw" size={13} /> Regenerar QR
              </button>
            </div>
          )}

          {visualState === "connecting" && (
            <div style={{ padding: 28, display: "flex", flexDirection: "column", alignItems: "center", flex: 1, justifyContent: "center", textAlign: "center" }}>
              <div style={{ width: 96, height: 96, borderRadius: "50%", background: "var(--brand-soft)", display: "grid", placeItems: "center", marginBottom: 18 }}>
                <Icon name="loader-2" size={36} style={{ color: "var(--brand)", animation: "spin 0.9s linear infinite" }} />
              </div>
              <div style={{ fontSize: 16, fontWeight: 600 }}>Conectando con WhatsApp…</div>
              <div className="t-sm t-muted" style={{ marginTop: 4 }}>Estableciendo sesión Baileys segura</div>
            </div>
          )}

          {visualState === "connected" && (
            <div style={{ padding: 28, flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 16px", background: "var(--success-soft)", border: "1px solid #BBF7D0", borderRadius: 12, marginBottom: 20 }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#16A34A", display: "grid", placeItems: "center", color: "white" }}>
                  <Icon name="check" size={18} />
                </div>
                <div>
                  <div style={{ fontWeight: 600, color: "var(--success-fg)" }}>WhatsApp conectado correctamente</div>
                  <div style={{ fontSize: 12.5, color: "var(--success-fg)", opacity: 0.85 }}>Tu bot ya puede enviar y recibir mensajes.</div>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 16, padding: 16, border: "1px solid var(--border)", borderRadius: 12 }}>
                <div className="av av--xl" style={{ background: "#25D366" }}>
                  <Icon name="message-circle" size={24} color="white" />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600 }}>{bot.whatsapp.profileName || 'Bodegas Don Carlos'}</div>
                  <div className="t-sm t-mono t-muted">{bot.whatsapp.phoneNumber}</div>
                  <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                    <span className="badge badge--success"><span className="dot"></span> En línea</span>
                    <span className="badge badge--neutral t-mono">Vinculado {connectedTimeAgo}</span>
                  </div>
                </div>
                <button className="btn btn--danger-outline btn--sm" onClick={() => setConfirmDisconnect(true)}>
                  <Icon name="unplug" size={13} /> Desconectar
                </button>
              </div>

              <div style={{ marginTop: 20, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
                <Stat label="Sesión Baileys" value="Activa" sub="WebSocket OK" />
                <Stat label="Mensajes hoy" value="0" sub="0 enviados / 0 recibidos" />
                <Stat label="Calidad WA" value="Alta" sub="Sin advertencias" />
              </div>

              <div style={{ marginTop: 20, padding: 14, background: "var(--bg-surface-2)", borderRadius: 10, fontSize: 12.5, color: "var(--fg-secondary)", display: "flex", gap: 10 }}>
                <Icon name="info" size={15} style={{ color: "var(--info)", flexShrink: 0, marginTop: 1 }} />
                <div>
                  <strong>Próximo paso:</strong> personaliza la identidad del bot, su tono y horario de atención antes de activarlo.
                  <div style={{ marginTop: 8 }}>
                    <button className="btn btn--primary btn--sm" onClick={() => navigate('/admin/bot-config')}>Ir a configuración <Icon name="arrow-right" size={13} /></button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="card">
            <div className="card__head">
              <div>
                <div className="card__title">Cómo vincular WhatsApp</div>
                <div className="card__sub">Sigue estos pasos en tu celular</div>
              </div>
            </div>
            <div className="card__body">
              <ol style={{ display: "flex", flexDirection: "column", gap: 14, padding: 0, margin: 0, listStyle: "none" }}>
                {[
                  { t: "Abre WhatsApp en tu celular", s: "Asegúrate de usar el número con el que quieres operar" },
                  { t: "Toca Menú (⋮) o Configuración", s: "Android: arriba a la derecha · iPhone: abajo" },
                  { t: "Selecciona 'Dispositivos vinculados'", s: "Verás la lista de tus sesiones activas" },
                  { t: "Toca 'Vincular un dispositivo'", s: "Apunta la cámara al QR de la izquierda" },
                ].map((step, i) => (
                  <li key={i} style={{ display: "flex", gap: 12 }}>
                    <div style={{ width: 24, height: 24, borderRadius: "50%", background: "var(--bg-inverse)", color: "white", display: "grid", placeItems: "center", fontSize: 11.5, fontWeight: 600, flexShrink: 0, fontFamily: "var(--font-mono)" }}>{i + 1}</div>
                    <div>
                      <div style={{ fontSize: 13.5, fontWeight: 500 }}>{step.t}</div>
                      <div className="t-xs t-muted">{step.s}</div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="alert alert--info">
            <Icon name="shield" size={16} style={{ flexShrink: 0, marginTop: 1 }} />
            <div>
              <div className="alert__title">Tus mensajes son privados</div>
              <div style={{ fontSize: 12.5 }}>Quipu nunca accede al cifrado E2E de WhatsApp. Las conversaciones se almacenan cifradas en tu tenant aislado (multi-tenant DB + RLS).</div>
            </div>
          </div>

          <div className="card">
            <div className="card__head">
              <div className="card__title">Estado en tiempo real</div>
              <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 6, fontSize: 11.5, color: "var(--fg-tertiary)" }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--success)" }} className="pulse-dot"></span>
                WebSocket
              </div>
            </div>
            <div className="card__body" style={{ fontFamily: "var(--font-mono)", fontSize: 11.5, color: "var(--fg-secondary)", display: "flex", flexDirection: "column", gap: 6 }}>
              <LogLine ts={nowHHMMSS(-3)} lvl="info" msg={visualState === "connected" ? "session.authenticated" : "qr.generated"} />
              <LogLine ts={nowHHMMSS(-2)} lvl="info" msg="awaiting.scan" />
              {visualState === "connecting" && <LogLine ts={nowHHMMSS(-1)} lvl="info" msg="pairing.confirmed" />}
              {visualState === "connected" && <LogLine ts={nowHHMMSS(0)} lvl="ok" msg={"connection.open · jid=" + (bot.whatsapp.phoneNumber || '').replace(/\D/g, '') + "@s.whatsapp.net"} />}
            </div>
          </div>
        </div>
      </div>
      </div>

      <ConfirmDialog
        open={confirmDisconnect}
        title="¿Desconectar WhatsApp?"
        description="El bot dejará de enviar y recibir mensajes hasta que vuelvas a vincular un número."
        confirmLabel="Desconectar"
        cancelLabel="Cancelar"
        variant="danger"
        onConfirm={handleDisconnect}
        onCancel={() => setConfirmDisconnect(false)}
      />
    </div>
  );
};

const Stat = ({ label, value, sub }) => (
  <div style={{ padding: 12, border: "1px solid var(--border)", borderRadius: 10 }}>
    <div className="t-xs t-muted" style={{ textTransform: "uppercase", letterSpacing: "0.04em" }}>{label}</div>
    <div style={{ fontSize: 18, fontWeight: 600, fontVariantNumeric: "tabular-nums", marginTop: 2 }}>{value}</div>
    <div className="t-xs t-dim" style={{ marginTop: 2 }}>{sub}</div>
  </div>
);

const LogLine = ({ ts, lvl, msg }) => (
  <div style={{ display: "flex", gap: 10 }}>
    <span style={{ color: "var(--fg-muted)" }}>{ts}</span>
    <span style={{ color: lvl === "ok" ? "var(--success)" : lvl === "warn" ? "var(--warning)" : lvl === "err" ? "var(--danger)" : "var(--info)" }}>{lvl.padEnd(4, " ")}</span>
    <span>{msg}</span>
  </div>
);

function nowHHMMSS(offsetSec = 0) {
  const d = new Date(Date.now() + offsetSec * 1000);
  return d.toTimeString().slice(0, 8);
}

function timeAgo(date) {
  const diff = Math.floor((Date.now() - date.getTime()) / 1000);
  if (diff < 5) return 'recién';
  if (diff < 60) return `hace ${diff} seg`;
  if (diff < 3600) return `hace ${Math.floor(diff / 60)} min`;
  if (diff < 86400) return `hace ${Math.floor(diff / 3600)} h`;
  return `hace ${Math.floor(diff / 86400)} días`;
}

const FakeQR = ({ scanning, seed = 'default' }) => {
  const N = 25;
  const grid = React.useMemo(() => {
    // Hash determinístico del seed para que cada QR generado se vea diferente
    let h = 0;
    for (let i = 0; i < seed.length; i++) h = ((h << 5) - h + seed.charCodeAt(i)) | 0;
    const g = [];
    for (let r = 0; r < N; r++) {
      const row = [];
      for (let c = 0; c < N; c++) {
        const inFinder = (r < 7 && c < 7) || (r < 7 && c >= N - 7) || (r >= N - 7 && c < 7);
        if (inFinder) {
          const lr = r < 7 ? r : N - 1 - r;
          const lc = c < 7 ? c : N - 1 - c;
          const onEdge = lr === 0 || lr === 6 || lc === 0 || lc === 6;
          const inCore = lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4;
          row.push(onEdge || inCore ? 1 : 0);
        } else {
          row.push(((r * 7 + c * 13 + r * c + h) % 5) % 2);
        }
      }
      g.push(row);
    }
    return g;
  }, [seed]);

  const cell = 8;
  const size = N * cell;
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ display: "block" }}>
        {grid.map((row, r) => row.map((v, c) => v ? <rect key={`${r}-${c}`} x={c * cell} y={r * cell} width={cell} height={cell} fill="#18181B" rx="0.5" /> : null))}
      </svg>
      {scanning && (
        <div style={{ position: "absolute", inset: 0, overflow: "hidden", borderRadius: 4 }}>
          <div style={{ position: "absolute", left: 0, right: 0, height: 3, background: "linear-gradient(90deg, transparent, var(--brand), transparent)", boxShadow: "0 0 16px 4px rgba(255,107,26,0.5)", animation: "scan 1.6s ease-in-out 1" }} />
          <div style={{ position: "absolute", inset: 0, background: "rgba(255,107,26,0.04)" }} />
        </div>
      )}
      <style>{`
        @keyframes scan { 0% { top: 0; } 100% { top: 100%; } }
      `}</style>
    </div>
  );
};

export { AdminWhatsApp }
