import { defineStore } from 'pinia'
import api from '../services/api'

export interface MarriagePlan {
    id: string
    title: string
    note: string
    target_date: string | null
    is_done: boolean
    created_at: string
}

export const useMarriagePlanStore = defineStore('marriagePlan', {
    state: () => ({
        plans: [] as MarriagePlan[],
        loading: false,
    }),
    getters: {
        completedCount: (state) => state.plans.filter(p => p.is_done).length,
        totalCount: (state) => state.plans.length,
    },
    actions: {
        async fetchPlans() {
            this.loading = true
            try {
                const res = await api.get('/marriage-plans')
                this.plans = res.data ?? []
            } finally {
                this.loading = false
            }
        },
        async createPlan(payload: { title: string; note?: string; target_date?: string }) {
            const res = await api.post('/marriage-plans', payload)
            this.plans.unshift(res.data)
            return res.data
        },
        async togglePlan(id: string, isDone: boolean) {
            await api.put(`/marriage-plans/${id}`, { is_done: isDone })
            const plan = this.plans.find(p => p.id === id)
            if (plan) plan.is_done = isDone
        },
        async deletePlan(id: string) {
            await api.delete(`/marriage-plans/${id}`)
            this.plans = this.plans.filter(p => p.id !== id)
        }
    }
})
