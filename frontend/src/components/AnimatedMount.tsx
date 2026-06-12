// src/components/AnimatedMount.tsx
// Retrasa el desmontaje de su contenido para permitir reproducir una animación de salida.
// Cuando `open` pasa de true → false: añade la clase "is-closing" y desmonta tras `duration` ms.
// Cuando `open` pasa de false → true: monta inmediatamente (la animación de entrada vive en el CSS hijo).

import { useEffect, useRef, useState, type ReactNode } from 'react'

type Props = {
  open: boolean
  duration?: number
  className?: string
  children: ReactNode
}

export function AnimatedMount({ open, duration = 200, className = '', children }: Props) {
  const [mounted, setMounted] = useState(open)
  const [closing, setClosing] = useState(false)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    if (open) {
      // Abriendo: cancelar cualquier cierre pendiente y montar
      if (timerRef.current) {
        window.clearTimeout(timerRef.current)
        timerRef.current = null
      }
      setClosing(false)
      setMounted(true)
    } else if (mounted) {
      // Cerrando: marcar como is-closing, desmontar al terminar la animación
      setClosing(true)
      timerRef.current = window.setTimeout(() => {
        setMounted(false)
        setClosing(false)
        timerRef.current = null
      }, duration)
    }
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current)
        timerRef.current = null
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, duration])

  if (!mounted) return null

  const composedClassName = (closing ? 'is-closing ' : '') + className
  return <div className={composedClassName.trim()}>{children}</div>
}

export default AnimatedMount
