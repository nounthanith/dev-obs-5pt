import { reactive, computed } from 'vue'

const state = reactive({ lines: [], placed: false, placedTotal: 0 })

export const count = computed(() => state.lines.reduce((s, l) => s + l.qty, 0))
export const total = computed(() => state.lines.reduce((s, l) => s + l.price * l.qty, 0))

export function useCart() {
  const add = (item) => {
    state.placed = false
    const found = state.lines.find((l) => l.id === item.id)
    found ? found.qty++ : state.lines.push({ ...item, qty: 1 })
  }
  const change = (line, delta) => {
    line.qty += delta
    if (line.qty <= 0) state.lines = state.lines.filter((l) => l.id !== line.id)
  }
  const place = () => {
    state.placedTotal = total.value
    state.placed = true
  }
  return { state, count, total, add, change, place }
}
