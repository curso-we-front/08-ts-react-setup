/**
 * Tarea 3: Componente Button con variantes tipadas.
 *
 * Las union types en las props garantizan que solo
 * puedes pasar valores válidos: variant="primary" compila,
 * variant="rojo" da error de compilación.
 */

interface ButtonProps {
  label: string
  onClick: () => void
  variant?: 'primary' | 'secondary' | 'danger'
  disabled?: boolean
  size?: 'sm' | 'md' | 'lg'
}

export function Button({
  label,
  onClick,
  variant = 'primary',
  disabled = false,
  size = 'md',
}: ButtonProps) {
  // TODO: implementa el botón aplicando clases CSS según variant y size
  return (
    <button onClick={onClick} disabled={disabled}>
      {label}
    </button>
  )
}
