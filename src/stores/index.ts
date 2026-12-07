import { createPinia, getActivePinia, type Pinia, type Store } from "pinia";
import { resetSetupStorePlugin } from "./plugin/resetPlugin";

export const pinia = createPinia();

// Register global Pinia plugins
pinia.use(resetSetupStorePlugin);

/**
 * Resets all instantiated domain stores (ex: 'rockets/catalog')
 */
export function resetAllDomainStores(excludedIds: string[] = ["app/ui"]): void {
  const activePinia = getActivePinia() as (Pinia & { _s: Map<string, Store> }) | undefined;
  if (!activePinia) return;

  activePinia._s.forEach((store, id) => {
    if (!excludedIds.includes(id)) {
      store.$reset()
    };
  });
}
