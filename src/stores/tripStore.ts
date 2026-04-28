import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getTrips, createTrip, getTripDetails, addActivity, addChecklist, toggleChecklist } from '../services/tripService'

export const useTripStore = defineStore('trips', () => {
    const trips = ref<any[]>([])
    const currentTrip = ref<any>(null)
    const isLoading = ref(false)
    const error = ref<string | null>(null)

    async function fetchTrips() {
        isLoading.value = true
        error.value = null
        try {
            trips.value = await getTrips()
        } catch (err: any) {
            error.value = err.message || 'Failed to fetch trips'
        } finally {
            isLoading.value = false
        }
    }

    async function addTrip(data: any) {
        try {
            const newTrip = await createTrip(data)
            trips.value.unshift(newTrip)
        } catch (err: any) {
            error.value = err.message || 'Failed to add trip'
            throw err
        }
    }

    async function fetchTripDetails(id: string) {
        isLoading.value = true
        error.value = null
        try {
            currentTrip.value = await getTripDetails(id)
        } catch (err: any) {
            error.value = err.message || 'Failed to fetch trip details'
        } finally {
            isLoading.value = false
        }
    }

    async function createActivity(tripId: string, data: any) {
        try {
            await addActivity(tripId, data)
            await fetchTripDetails(tripId)
        } catch (err: any) {
            error.value = err.message || 'Failed to add activity'
            throw err
        }
    }

    async function createChecklist(tripId: string, data: any) {
        try {
            await addChecklist(tripId, data)
            await fetchTripDetails(tripId)
        } catch (err: any) {
            error.value = err.message || 'Failed to add checklist item'
            throw err
        }
    }

    async function updateChecklistStatus(tripId: string, checklistId: string, isDone: boolean) {
        try {
            await toggleChecklist(tripId, checklistId, isDone)
            const item = currentTrip.value?.checklists?.find((c: any) => c.id === checklistId)
            if (item) {
                item.is_done = isDone
            }
        } catch (err: any) {
            error.value = err.message || 'Failed to update checklist'
            throw err
        }
    }

    return { trips, currentTrip, isLoading, error, fetchTrips, addTrip, fetchTripDetails, createActivity, createChecklist, updateChecklistStatus }
})
