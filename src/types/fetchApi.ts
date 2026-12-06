import type { Ref, ComputedRef } from "vue";

export type FetchStatus = "idle" | "pending" | "fulfilled" | "rejected";

export interface UseFetchOptions extends RequestInit {
    immediate?: boolean;
};

export interface UseFetchReturn<T> {
    data: Ref<T | null>;
    error: Ref<Error | null>;
    status: Ref<FetchStatus>;
    isPending: ComputedRef<boolean>;
    isFulfilled: ComputedRef<boolean>;
    isRejected: ComputedRef<boolean>;
    execute: () => Promise<void>;
};

