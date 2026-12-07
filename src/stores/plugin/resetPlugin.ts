import { toRaw } from 'vue'
import type { PiniaPluginContext } from 'pinia'

function cloneValue<T>(value: T): T {
  const raw = toRaw(value)

  if (raw instanceof Map) {
    return new Map(Array.from(raw.entries(), ([k, v]) => [k, cloneValue(v)])) as T
  }
  if (raw instanceof Set) {
    return new Set(Array.from(raw.values(), (v) => cloneValue(v))) as T
  }
  if (Array.isArray(raw)) {
    return raw.map((item) => cloneValue(item)) as T
  }
  if (raw !== null && typeof raw === 'object') {
    const copy: Record<string, unknown> = {}
    for (const [key, val] of Object.entries(raw)) {
      copy[key] = cloneValue(val)
    }
    return copy as T
  }

  return raw
}

export function resetSetupStorePlugin({ store }: PiniaPluginContext) {
  const initialState = cloneValue(store.$state)

  store.$reset = () => {
    store.$patch(cloneValue(initialState))
  }
}
