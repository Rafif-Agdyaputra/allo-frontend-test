import { computed, reactive, readonly } from 'vue'
import { fetchRocket, fetchRockets } from '@/services/rockets'
import type { NewRocket, RequestStatus, Rocket } from '@/types/rocket'

interface RocketState {
  remoteRockets: Rocket[]
  localRockets: Rocket[]
  listStatus: RequestStatus
  listError: string | null
  selectedRocket: Rocket | null
  detailStatus: RequestStatus
  detailError: string | null
}

const state = reactive<RocketState>({
  remoteRockets: [],
  localRockets: [],
  listStatus: 'idle',
  listError: null,
  selectedRocket: null,
  detailStatus: 'idle',
  detailError: null,
})

const rockets = computed(() => [...state.localRockets, ...state.remoteRockets])
let nextLocalId = 0
let listRequest = 0
let detailRequest = 0

async function loadRockets () {
  const request = ++listRequest
  state.listStatus = 'loading'
  state.listError = null
  try {
    const result = await fetchRockets()
    if (request !== listRequest) return
    state.remoteRockets = result
    state.listStatus = 'success'
  } catch (error) {
    if (request !== listRequest) return
    state.listError = error instanceof Error ? error.message : 'Failed to load rockets'
    state.listStatus = 'error'
  }
}

async function loadRocket (id: string) {
  const request = ++detailRequest
  state.selectedRocket = null
  state.detailError = null
  const localRocket = state.localRockets.find(rocket => rocket.id === id)
  if (localRocket) {
    state.selectedRocket = localRocket
    state.detailStatus = 'success'
    return
  }
  if (id.startsWith('local-')) {
    state.detailError = 'Rocket not found'
    state.detailStatus = 'error'
    return
  }
  state.detailStatus = 'loading'
  try {
    const result = await fetchRocket(id)
    if (request !== detailRequest) return
    state.selectedRocket = result
    state.detailStatus = 'success'
  } catch (error) {
    if (request !== detailRequest) return
    state.detailError = error instanceof Error ? error.message : 'Failed to load rocket'
    state.detailStatus = 'error'
  }
}

function addRocket (rocket: NewRocket): Rocket {
  const newRocket: Rocket = { ...rocket, id: `local-${++nextLocalId}` }
  state.localRockets.push(newRocket)
  return newRocket
}

export function useRocketStore () {
  return { state: readonly(state), rockets, loadRockets, loadRocket, addRocket }
}
