import type { Rocket, PaginatedResponse, RocketQueryParams } from "../types/rocket.types";

const BASE_URL = "https://lldev.thespacedevs.com/2.2.0/config/launcher"
export const BASE_PARAMS: RocketQueryParams = {
  manufacturer_name: "SpaceX",
  mode: "detailed",
  limit: 20
}

function buildUrl(path: string, params?: RocketQueryParams): string {
  const url = new URL(`${BASE_URL}${path}`);

  if (params) {
    Object.entries(params)
      .forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.set(key, String(value))
        }
      })
  }

  return url.toString();
}

async function fetchJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
    signal
  });

  if (!response.ok) {
    let detail = response.statusText;

    try {
      const errBody = await response.json();
      if (errBody?.detail) detail = String(errBody.detail)
    } catch {
      // fallback to http statusText if response not json
    }

    throw new Error(`HTTP ${response.status}: ${detail}`)
  }

  return response.json() as Promise<T>
}

export const rocketsApi = {
  getAll(
    params: RocketQueryParams = BASE_PARAMS,
    options?: { signal?: AbortSignal }
  ): Promise<PaginatedResponse<Rocket>> {
    const url = buildUrl("/", params);
    return fetchJson<PaginatedResponse<Rocket>>(url, options?.signal)
  },

  getById(
    id: number,
    options?: { signal?: AbortSignal }
  ): Promise<Rocket> {
    const url = buildUrl(`/${id}`);
    return fetchJson<Rocket>(url, options?.signal)
  }
}
