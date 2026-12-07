import { watch, toValue, onWatcherCleanup, type MaybeRefOrGetter } from "vue";
import { storeToRefs } from "pinia";
import { useRocketStore } from "../stores/useRocketStore";

export function useRocketDetail(rocketId: MaybeRefOrGetter<number>) {
  const store = useRocketStore();
  const {
    activeRocket,
    detailStatus,
    detailErr,
    isDetailPending,
    isDetailFulfilled,
    isDetailRejected
  } = storeToRefs(store);

  if (rocketId !== undefined) {
    watch(() => toValue(rocketId), (id) => {
      if (!Number.isFinite(id)) return;
      const abortCtrl = new AbortController();
      onWatcherCleanup(() => abortCtrl.abort());
      store.fetchRocketDetail(id, { signal: abortCtrl.signal });
    }, { immediate: true })
  };

  return {
    // data
    rocket: activeRocket,
    // lifecycle state
    status: detailStatus,
    error: detailErr,
    isPending: isDetailPending,
    isFulfilled: isDetailFulfilled,
    isRejected: isDetailRejected,

    refresh: () => store.fetchRocketDetail(toValue(rocketId))
  }
}
