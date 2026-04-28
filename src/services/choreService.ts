import api from './api'

export const getChores = async () => {
    const response = await api.get('/chores')
    return response.data.data
}

export const createChore = async (choreData: { title: string, description: string, assigned_to?: string, due_date?: string }) => {
    const response = await api.post('/chores', choreData)
    return response.data
}

export const updateChoreStatus = async (id: string, status: string) => {
    const response = await api.patch(`/chores/${id}/status`, { status })
    return response.data
}

export const deleteChore = async (id: string) => {
    const response = await api.delete(`/chores/${id}`)
    return response.data
}
