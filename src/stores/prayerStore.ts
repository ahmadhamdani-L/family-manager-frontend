import { defineStore } from 'pinia'
import api from '../services/api'

const PRAYERS = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha']

export interface PrayerLog {
    id: string
    prayer_name: string
    is_done: boolean
    date: string
}

export const usePrayerStore = defineStore('prayer', {
    state: () => ({
        logs: [] as PrayerLog[],
        loading: false,
        prayers: PRAYERS,
    }),
    getters: {
        todayStatus: (state) => {
            return PRAYERS.map(name => ({
                name,
                done: state.logs.some(l => l.prayer_name === name && l.is_done)
            }))
        },
        completedCount: (state) => state.logs.filter(l => l.is_done).length,
    },
    actions: {
        async fetchLogs(date?: string, memberId?: string) {
            this.loading = true
            try {
                const params: any = {}
                if (date) params.date = date
                if (memberId) params.member_id = memberId
                const res = await api.get('/prayers', { params })
                this.logs = res.data ?? []
            } finally {
                this.loading = false
            }
        },
        async togglePrayer(name: string, isDone: boolean, date?: string, memberId?: string) {
            const dateStr = date ?? new Date().toISOString().split('T')[0]
            const payload: any = {
                prayer_name: name,
                is_done: isDone,
                date: dateStr,
            }
            if (memberId) payload.member_id = memberId
            
            const res = await api.post('/prayers', payload)
            // Refresh logs
            const existing = this.logs.find(l => l.prayer_name === name)
            if (existing) {
                existing.is_done = isDone
            } else {
                this.logs.push(res.data)
            }
        }
    }
})
