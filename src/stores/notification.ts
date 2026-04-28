import { defineStore } from 'pinia'

export interface Notification {
    id: number
    message: string
    type: 'success' | 'error' | 'info' | 'warning'
    timeout?: number
}

export const useNotificationStore = defineStore('notification', {
    state: () => ({
        notifications: [] as Notification[]
    }),
    actions: {
        add(message: string, type: Notification['type'] = 'info', timeout = 5000) {
            const id = Date.now()
            this.notifications.push({ id, message, type, timeout })

            if (timeout > 0) {
                setTimeout(() => {
                    this.remove(id)
                }, timeout)
            }
        },
        remove(id: number) {
            this.notifications = this.notifications.filter(n => n.id !== id)
        },
        success(message: string) {
            this.add(message, 'success')
        },
        error(message: string) {
            this.add(message, 'error')
        },
        info(message: string) {
            this.add(message, 'info')
        }
    }
})
