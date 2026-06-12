// src/lib/icons.tsx
// Wrapper compatible con el prototipo: <Icon name="qr-code" /> -> componente lucide-react
// Mantiene la API original del prototipo para no tener que reescribir cientos de usos.

import * as LucideIcons from 'lucide-react'
import type { CSSProperties, ComponentType } from 'react'

type IconProps = {
  name: string
  size?: number
  strokeWidth?: number
  className?: string
  style?: CSSProperties
  color?: string
}

// kebab-case -> PascalCase (ej: "arrow-left" -> "ArrowLeft")
function toPascalCase(kebab: string): string {
  return kebab
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')
}

export const Icon = ({
  name,
  size = 16,
  strokeWidth = 1.75,
  className = '',
  style = {},
  color,
}: IconProps) => {
  const pascalName = toPascalCase(name)
  const LucideComp = (LucideIcons as unknown as Record<string, ComponentType<{
    size?: number
    strokeWidth?: number
    className?: string
    style?: CSSProperties
    color?: string
  }> | undefined>)[pascalName]

  if (!LucideComp) {
    if (import.meta.env.DEV) {
      console.warn(`[Icon] Icono no encontrado en lucide-react: "${name}" (intentado como "${pascalName}")`)
    }
    return (
      <span
        className={className}
        style={{ display: 'inline-block', width: size, height: size, ...style }}
        aria-hidden="true"
      />
    )
  }

  return (
    <LucideComp
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      style={{ color, display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
    />
  )
}

export default Icon
