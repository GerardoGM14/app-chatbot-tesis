// src/components/ui/ConfirmDialog.tsx — Modal de confirmación reutilizable
import { Icon } from '@/lib/icons'
import { AnimatedMount } from '@/components/AnimatedMount'

type Variant = 'danger' | 'warning' | 'info'

type Props = {
  open: boolean
  title: string
  description?: string
  confirmLabel?: string
  cancelLabel?: string
  variant?: Variant
  onConfirm: () => void
  onCancel: () => void
}

const VARIANT_META: Record<Variant, { icon: string; color: string; bg: string }> = {
  danger:  { icon: 'alert-triangle',  color: 'var(--danger)',  bg: '#FEE2E2' },
  warning: { icon: 'alert-circle',    color: 'var(--warning)', bg: '#FEF3C7' },
  info:    { icon: 'info',            color: 'var(--info)',    bg: '#DBEAFE' },
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Confirmar',
  cancelLabel = 'Cancelar',
  variant = 'danger',
  onConfirm,
  onCancel,
}: Props) {
  const meta = VARIANT_META[variant]
  return (
    <AnimatedMount open={open} duration={200}>
      <>
        <div className="modal__overlay" onClick={onCancel}>
          <div className="modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 420 }}>
            <div className="modal__body" style={{ textAlign: 'center', paddingTop: 28, paddingBottom: 8 }}>
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: '50%',
                  background: meta.bg,
                  color: meta.color,
                  display: 'grid',
                  placeItems: 'center',
                  margin: '0 auto 14px',
                }}
              >
                <Icon name={meta.icon} size={24} />
              </div>
              <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 6 }}>{title}</div>
              {description && (
                <div className="t-sm t-muted" style={{ marginBottom: 4 }}>
                  {description}
                </div>
              )}
            </div>
            <div className="modal__foot">
              <button className="btn btn--secondary" onClick={onCancel}>
                {cancelLabel}
              </button>
              <button
                className="btn btn--primary"
                style={variant === 'danger' ? { background: 'var(--danger)', borderColor: 'var(--danger)' } : undefined}
                onClick={onConfirm}
              >
                {confirmLabel}
              </button>
            </div>
          </div>
        </div>
      </>
    </AnimatedMount>
  )
}

export default ConfirmDialog
