import { defineStore } from 'pinia'
import api from '../services/api'

export interface Member {
    id: string
    name: string
    email: string
    role: string
    family_position: string
    religion: string
    marital_status: string
}

export const useMemberStore = defineStore('member', {
    state: () => ({
        members: [] as Member[],
        loading: false,
    }),
    actions: {
        async fetchMembers() {
            this.loading = true
            try {
                const res = await api.get('/members')
                this.members = res.data
            } finally {
                this.loading = false
            }
        },
        async inviteMember(payload: Partial<Member> & { password: string }) {
            const res = await api.post('/members', payload)
            this.members.push(res.data)
            return res.data
        },
        async updateMember(id: string, payload: Partial<Member>) {
            const res = await api.put(`/members/${id}`, payload)
            const idx = this.members.findIndex(m => m.id === id)
            if (idx !== -1) this.members[idx] = res.data
            return res.data
        },
        async removeMember(id: string) {
            await api.delete(`/members/${id}`)
            this.members = this.members.filter(m => m.id !== id)
        }
    }
})
