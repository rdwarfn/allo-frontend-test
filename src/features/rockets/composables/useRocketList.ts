import { watch, toValue, onWatcherCleanup, type MaybeRefOrGetter } from "vue";
import { storeToRefs } from "pinia";
import { useRocketStore } from "../stores/useRocketStore";
import type { RocketQueryParams } from "../types/rocket.types";

export function useRocketList(queryParams?: MaybeRefOrGetter<RocketQueryParams>) {
  const store = useRocketStore();

  const {
    rockets,
    totalCount,
    listStatus,
    listErr,
    isListPending,
    isListFulfilled,
    isListRejected,
  } = storeToRefs(store);

  if (queryParams !== undefined) {
    watch(() => toValue(queryParams), params => {
      const abortCtrl = new AbortController();
      onWatcherCleanup(() => abortCtrl.abort());
      store.fetchRockets(params, { signal: abortCtrl.signal })
    }, { immediate: true, deep: true });
  };

  return {
    // data
    rockets,
    totalCount,

    // lifecycle state
    status: listStatus,
    error: listErr,
    isPending: isListPending,
    isFulfilled: isListFulfilled,
    isRejected: isListRejected,

    // actions
    refresh: () => store.fetchRockets(toValue(queryParams)),
  }
}
