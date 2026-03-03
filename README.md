# 08 — React + TypeScript: Setup y Props

## Objetivo

Configurar un proyecto React con TypeScript usando Vite y aprender a tipar props correctamente.

## Setup

```bash
npm create vite@latest . -- --template react-ts
npm install
npm run dev
```

## Tareas

### Tarea 1 — Tipar props con interface (`src/components/ArticleCard.tsx`)
```tsx
interface ArticleCardProps {
  id: number
  title: string
  author: string
  publishedAt: Date
  tags?: string[]
  onRead: (id: number) => void  // callback tipado
}

export function ArticleCard({ id, title, author, publishedAt, tags = [], onRead }: ArticleCardProps) {
  // ...
}
```

### Tarea 2 — Props con children (`src/components/Layout.tsx`)
```tsx
interface LayoutProps {
  title: string
  children: React.ReactNode  // acepta cualquier JSX
}
```
Crea un layout con header, main y footer.

### Tarea 3 — Props opcionales vs requeridas (`src/components/Button.tsx`)
```tsx
interface ButtonProps {
  label: string                                    // requerida
  onClick: () => void                              // requerida
  variant?: 'primary' | 'secondary' | 'danger'   // opcional con union
  disabled?: boolean                               // opcional
  size?: 'sm' | 'md' | 'lg'                       // opcional
}
```

### Tarea 4 — Componente genérico (`src/components/List.tsx`)
```tsx
interface ListProps<T> {
  items: T[]
  renderItem: (item: T, index: number) => React.ReactNode
  keyExtractor: (item: T) => string | number
  emptyMessage?: string
}

export function List<T>({ items, renderItem, keyExtractor, emptyMessage = 'No items' }: ListProps<T>) {
  // ...
}

// Uso:
<List
  items={articles}
  renderItem={(article) => <ArticleCard {...article} onRead={handleRead} />}
  keyExtractor={(article) => article.id}
/>
```

## Estructura esperada

```
08-ts-react-setup/
├── src/
│   ├── components/
│   │   ├── ArticleCard.tsx
│   │   ├── Button.tsx
│   │   ├── Layout.tsx
│   │   └── List.tsx
│   ├── types/
│   │   └── article.ts
│   ├── App.tsx
│   └── main.tsx
├── tsconfig.json
└── package.json
```

## Criterios de evaluación

- [ ] No hay `any` ni `React.FC` (se recomienda tipar los props directamente)
- [ ] El componente `List<T>` funciona con artículos, usuarios, cualquier tipo
- [ ] El compilador avisa si falta una prop requerida al usar los componentes
- [ ] `onRead` está tipado — no acepta argumentos equivocados
