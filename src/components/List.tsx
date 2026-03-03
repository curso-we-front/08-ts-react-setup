import React from 'react'

/**
 * Tarea 4: Componente genérico de lista.
 *
 * <T> hace que este componente funcione con cualquier tipo de dato.
 * El compilador garantiza que renderItem recibe el tipo correcto.
 */

interface ListProps<T> {
  items: T[]
  renderItem: (item: T, index: number) => React.ReactNode
  keyExtractor: (item: T) => string | number
  emptyMessage?: string
}

export function List<T>({
  items,
  renderItem,
  keyExtractor,
  emptyMessage = 'No hay elementos',
}: ListProps<T>) {
  // TODO: si items está vacío, muestra emptyMessage
  // Si no, mapea los items usando renderItem y keyExtractor para el key
  return <ul>TODO</ul>
}
