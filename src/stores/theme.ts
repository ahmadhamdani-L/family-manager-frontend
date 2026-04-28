import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useThemeStore = defineStore('theme', () => {
    const isDark = ref(localStorage.getItem('theme') === 'dark')

    function toggleTheme() {
        console.log('toggleTheme called')
        isDark.value = !isDark.value
        localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
        applyTheme()
    }

    function applyTheme() {
        console.log('Applying theme, isDark:', isDark.value)
        if (isDark.value) {
            document.documentElement.classList.add('dark')
            console.log('Added dark class to html')
        } else {
            document.documentElement.classList.remove('dark')
            console.log('Removed dark class from html')
        }
    }

    // Initial apply
    applyTheme()

    return { isDark, toggleTheme }
})
