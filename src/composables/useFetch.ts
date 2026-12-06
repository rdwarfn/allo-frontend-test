import { ref, computed, watchEffect, toValue, type MaybeRefOrGetter, type Ref } from "vue"
import type { FetchStatus, UseFetchOptions, UseFetchReturn } from "@/types/fetchApi";

export function useFetch<T = unknown>(
    url: MaybeRefOrGetter<string>,
    options: UseFetchOptions = {}
): UseFetchReturn<T> {

    const { immediate = true, ...fetchOptions } = options;

    const data = ref<T | null>(null) as Ref<T | null>;
    const error = ref<Error | null>(null);
    const status = ref<FetchStatus>("idle");

    const isPending = computed(() => status.value === "pending");
    const isFulfilled = computed(() => status.value === "fulfilled");
    const isRejected = computed(() => status.value === "rejected");

    let abortCtrl: AbortController | null = null;

    const execute = async (): Promise<void> => {
        if (abortCtrl) {
            // @ts-ignore: does not exist on type 'never'
            abortCtrl.abort();
        }

        abortCtrl = new AbortController();
        status.value = "pending";
        error.value = null;

        try {
            const resolvedUrl = toValue(url);

            const response = await fetch(resolvedUrl, {
                ...fetchOptions,
                signal: abortCtrl.signal,
                headers: {
                    "Content-Type": "application/json",
                    ...fetchOptions.headers
                },
            });

            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
            }

            // parse response
            const json = (await response.json()) as T;
            data.value = json;
            status.value = "fulfilled";
        } catch (err: unknown) {
            if (err instanceof DOMException && err.name === "AbortError") {
                return;
            }

            error.value = err instanceof Error ? err : new Error('An unknown error occurred');
            status.value = "rejected";
        }
    };

    if (immediate) {
        watchEffect((onCleanup) => {
            execute();
            onCleanup(() => {
                abortCtrl?.abort();
            });
        });
    }

    return {
        data,
        error,
        status,
        isPending,
        isFulfilled,
        isRejected,
        execute
    }
};
