import type { Rocket } from '@/types/rocket'

const API_BASE = 'https://lldev.thespacedevs.com/2.2.0/config/launcher/'

interface ApiRocket {
  id: number
  full_name?: string | null
  description?: string | null
  image_url?: string | null
  launch_cost?: number | null
  manufacturer?: { country_code?: string | null } | null
  maiden_flight?: string | null
}

function normalizeRocket (rocket: ApiRocket): Rocket {
  return {
    id: String(rocket.id),
    name: rocket.full_name ?? null,
    description: rocket.description ?? null,
    imageUrl: rocket.image_url ?? null,
    launchCost: rocket.launch_cost ?? null,
    country: rocket.manufacturer?.country_code ?? null,
    firstFlight: rocket.maiden_flight ?? null,
  }
}

async function requestJson (url: string): Promise<unknown> {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`Rocket API request failed (${response.status})`)
  }
  return response.json()
}

function isApiRocket (value: unknown): value is ApiRocket {
  return typeof value === 'object' && value !== null &&
    'id' in value && typeof value.id === 'number'
}

export async function fetchRockets (): Promise<Rocket[]> {
  const query = new URLSearchParams({
    manufacturer__name: 'SpaceX',
    mode: 'detailed',
    limit: '20',
  })
  const data = await requestJson(`${API_BASE}?${query}`)
  if (typeof data !== 'object' || data === null || !('results' in data) ||
    !Array.isArray(data.results) || !data.results.every(isApiRocket)) {
    throw new Error('Invalid rocket list response')
  }
  return data.results.map(normalizeRocket)
}

export async function fetchRocket (id: string): Promise<Rocket> {
  const data = await requestJson(`${API_BASE}${encodeURIComponent(id)}/`)
  if (!isApiRocket(data)) throw new Error('Invalid rocket detail response')
  return normalizeRocket(data)
}
