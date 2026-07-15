// Node/Express + TypeScript analytics API (build variant 5)

export interface Analytics {
  id: number
  name: string
  owner?: string
}

const items: Analytics[] = []
let seq = 0

export function all(): Analytics[] {
  return items
}

export function add(name: string): Analytics {
  const item: Analytics = { id: ++seq, name }
  items.push(item)
  return item
}
