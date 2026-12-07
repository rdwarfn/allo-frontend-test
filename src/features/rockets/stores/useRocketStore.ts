import { ref, shallowRef, computed, readonly } from "vue";
import { defineStore } from "pinia";
import { rocketsApi } from "../api/rocket.api";
import type { RequestStatus } from "@/types/async.type";
import type {
  Rocket,
  Manufacturer,
  CreateRocketPayload,
  RocketQueryParams
} from "../types/rocket.types";

export const useRocketStore = defineStore("rockets/catalog", () => {
  // 1. state
  const entities = shallowRef<Map<number, Rocket>>(new Map());
  const listIds = ref<number[]>([]);
  const totalCount = ref(0);
  const activeRocketId = ref<number | null>(null);

  const listStatus = ref<RequestStatus>("idle");
  const listErr = ref<Error | null>(null);

  const detailStatus = ref<RequestStatus>("idle");
  const detailErr = ref<Error | null>(null);

  // 2. getters
  const rockets = computed<Rocket[]>(() => (
    listIds.value
      .map((id) => entities.value.get(id))
      .filter((item): item is Rocket => Boolean(item))
  ));

  const activeRocket = computed<Rocket | null>(() => {
    if (activeRocketId.value === null) return null
    return entities.value.get(activeRocketId.value) ?? null
  });

  // lifecycle boolean
  const isListPending = computed(() => listStatus.value === "pending");
  const isListFulfilled = computed(() => listStatus.value === "fulfilled");
  const isListRejected = computed(() => listStatus.value === "rejected");

  const isDetailPending = computed(() => detailStatus.value === "pending");
  const isDetailFulfilled = computed(() => detailStatus.value === "fulfilled");
  const isDetailRejected = computed(() => detailStatus.value === "rejected");

  const defaultManufacturer = computed<Manufacturer>(() => {
    const firstCached = entities.value.values().next().value as Rocket | undefined;
    if (firstCached?.manufacturer) return firstCached.manufacturer;

    return {
      id: 121,
      url: '',
      name: 'SpaceX',
      featured: true,
      type: 'Commercial',
      country_code: 'USA',
      abbrev: 'SpX',
      description: '',
      administrator: '',
      founding_year: '2002',
      launchers: 'Falcon | Starship',
      spacecraft: 'Dragon',
      launch_library_url: null,
      total_launch_count: 0,
      consecutive_successful_launches: 0,
      successful_launches: 0,
      failed_launches: 0,
      pending_launches: 0,
      consecutive_successful_landings: 0,
      successful_landings: 0,
      failed_landings: 0,
      attempted_landings: 0,
      info_url: '',
      wiki_url: '',
      logo_url: '',
      image_url: '',
      nation_url: '',
    }
  })

  // 3.
  function upsertMany(items: Rocket[]) {
    const next = new Map(entities.value);
    for (const item of items) {
      next.set(item.id, item);
    }
    entities.value = next;
  }

  function upsertOne(item: Rocket) {
    const next = new Map(entities.value);
    next.set(item.id, item);
    entities.value = next;
  }

  // 4. api actions (fetch list & detail)

  // use case 1: fetch list
  async function fetchRockets(
    params?: RocketQueryParams,
    options?: { signal: AbortSignal }
  ) {
    listStatus.value = "pending";
    listErr.value = null;

    try {
      const response = await rocketsApi.getAll(params, options);
      upsertMany(response.results);
      listIds.value = response.results.map((r) => r.id);
      totalCount.value = response.count;
      listStatus.value = "fulfilled";
    } catch (err) {
      if ((err as Error).name === "AbortError") return

      listErr.value = err instanceof Error ? err : new Error('Failed to fetch rockets');
      listStatus.value = "rejected";
    }
  }

  // use case 2: fetch detail
  async function fetchRocketDetail(id: number, options?: { signal: AbortSignal }) {
    activeRocketId.value = id;
    detailErr.value = null;

    // locally created items are already fulfilled
    if (id < 0 && entities.value.has(id)) {
      detailStatus.value = "fulfilled";
      return;
    };

    detailStatus.value = "pending";

    try {
      const rocket = await rocketsApi.getById(id, options);
      upsertOne(rocket);
      detailStatus.value = "fulfilled";
    } catch (err) {
      if ((err as Error).name === "AbortError") return;

      detailErr.value = err instanceof Error ? err : new Error(`Failed to load rocket #${id}`);
      detailStatus.value = "rejected";
    }
  }

  // 5. local state mutation (add & delete)

  // use case 3: add (client site only)
  function addRocket(payload: CreateRocketPayload): Rocket {
    const newRocket: Rocket = {
      id: -Date.now(),
      url: "",
      name: payload.name,
      full_name: payload.full_name,
      family: payload.family,
      variant: payload.variant,
      alias: "",
      description: payload.description,
      active: payload.active,
      reusable: payload.reusable,
      manufacturer: defaultManufacturer.value,
      program: [],
      min_stage: payload.min_stage,
      max_stage: payload.max_stage,
      length: payload.length,
      diameter: payload.diameter,
      launch_mass: payload.launch_mass,
      leo_capacity: payload.leo_capacity,
      gto_capacity: payload.gto_capacity,
      to_thrust: payload.to_thrust,
      vehicle_range: null,
      image_url: payload.image_url,
      wiki_url: payload.wiki_url,
      total_launch_count: 0,
      consecutive_successful_launches: 0,
      successful_launches: 0,
      failed_launches: 0,
      pending_launches: 0,
      attempted_landings: 0,
      successful_landings: 0,
      failed_landings: 0,
      consecutive_successful_landings: 0,
    };

    upsertOne(newRocket);
    listIds.value = [newRocket.id, ...listIds.value];
    totalCount.value += 1;

    if (listStatus.value === "idle") {
      listStatus.value = "fulfilled";
    };

    return newRocket;
  }

  return {
    rockets,
    activeRocket,
    totalCount: readonly(totalCount),


    // list state
    listStatus: readonly(listStatus),
    listErr: readonly(listErr),
    isListPending,
    isListFulfilled,
    isListRejected,

    // detail state
    detailStatus: readonly(detailStatus),
    detailErr: readonly(detailErr),
    isDetailPending,
    isDetailFulfilled,
    isDetailRejected,

    // actions
    fetchRockets,
    fetchRocketDetail,
    addRocket,
  }
})
