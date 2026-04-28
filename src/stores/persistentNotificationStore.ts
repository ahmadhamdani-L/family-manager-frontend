import { defineStore } from 'pinia'
import api from '../services/api'

export interface PersistentNotification {
    id: string
    user_id: string
    title: string
    message: string
    is_read: boolean
    created_at: string
}

export const usePersistentNotificationStore = defineStore('persistent_notification', {
    state: () => ({
        notifications: [] as PersistentNotification[],
        loading: false,
    }),
    getters: {
        unreadCount: (state) => state.notifications.filter(n => !n.is_read).length,
    },
    actions: {
        async fetchNotifications() {
            this.loading = true
            try {
                const res = await api.get('/notifications')
                this.notifications = res.data ?? []
            } finally {
                this.loading = false
            }
        },
        async markAsRead(id: string) {
            await api.put(`/notifications/${id}/read`)
            const notification = this.notifications.find(n => n.id === id)
            if (notification) {
                notification.is_read = true
            }
        }
    }
})
