import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getChores, createChore, updateChoreStatus, deleteChore } from '../services/choreService'

export const useChoreStore = defineStore('chores', () => {
    const chores = ref<any[]>([])
    const isLoading = ref(false)
    const error = ref<string | null>(null)

    async function fetchChores() {
        isLoading.value = true
        error.value = null
        try {
            chores.value = await getChores()
        } catch (err: any) {
            error.value = err.message || 'Failed to fetch chores'
        } finally {
            isLoading.value = false
        }
    }

    async function addChore(data: { title: string, description: string, assigned_to?: string, due_date?: string }) {
        try {
            const newChore = await createChore(data)
            chores.value.unshift(newChore)
        } catch (err: any) {
            error.value = err.message || 'Failed to add chore'
            throw err
        }
    }

    async function updateStatus(id: string, status: string) {
        try {
            await updateChoreStatus(id, status)
            const index = chores.value.findIndex(c => c.id === id)
            if (index !== -1) {
                chores.value[index].status = status
            }
        } catch (err: any) {
            error.value = err.message || 'Failed to update chore'
            throw err
        }
    }

    async function removeChore(id: string) {
        try {
            await deleteChore(id)
            chores.value = chores.value.filter(c => c.id !== id)
        } catch (err: any) {
            error.value = err.message || 'Failed to delete chore'
            throw err
        }
    }

    return { chores, isLoading, error, fetchChores, addChore, updateStatus, removeChore }
})
