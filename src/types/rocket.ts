export interface Rocket {
  id: string
  name: string | null
  description: string | null
  imageUrl: string | null
  launchCost: number | null
  country: string | null
  firstFlight: string | null
}

export type NewRocket = Omit<Rocket, 'id'>

export type RequestStatus = 'idle' | 'loading' | 'success' | 'error'
