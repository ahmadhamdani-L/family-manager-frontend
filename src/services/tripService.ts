import api from './api'

export const getTrips = async () => {
    const response = await api.get('/trips')
    return response.data.data
}

export const createTrip = async (data: { destination: string, start_date: string, end_date: string, description?: string }) => {
    const response = await api.post('/trips', data)
    return response.data
}

export const getTripDetails = async (id: string) => {
    const response = await api.get(`/trips/${id}/details`)
    return response.data
}

export const addActivity = async (tripId: string, data: { date: string, activity: string, location?: string }) => {
    const response = await api.post(`/trips/${tripId}/activities`, data)
    return response.data
}

export const addChecklist = async (tripId: string, data: { item: string, quantity?: number }) => {
    const response = await api.post(`/trips/${tripId}/checklists`, data)
    return response.data
}

export const toggleChecklist = async (tripId: string, checklistId: string, isDone: boolean) => {
    const response = await api.patch(`/trips/${tripId}/checklists/${checklistId}/toggle`, { is_done: isDone })
    return response.data
}
