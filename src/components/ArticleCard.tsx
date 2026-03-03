/**
 * Tarea 1: Componente con props tipadas.
 *
 * Nota: usamos interface en lugar de type para las props.
 * No usamos React.FC — tipamos los props directamente en la función.
 */

interface ArticleCardProps {
  id: number
  title: string
  author: string
  publishedAt: Date
  tags?: string[]
  onRead: (id: number) => void
}

export function ArticleCard({
  id,
  title,
  author,
  publishedAt,
  tags = [],
  onRead,
}: ArticleCardProps) {
  // TODO: implementa el JSX del componente
  // Muestra título, autor, fecha formateada, tags y un botón "Leer"
  // El botón llama a onRead(id)
  return <div>TODO</div>
}
