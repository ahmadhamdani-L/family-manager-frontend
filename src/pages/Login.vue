<template>
  <div class="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans transition-colors duration-500">
    <!-- Abstract decor ... (same as original) -->
    
    <div class="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
      <div class="text-center">
        <div class="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-pink-400 to-indigo-500 rounded-2xl shadow-xl shadow-indigo-500/20 transform rotate-3 mb-6">
          <svg class="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
          </svg>
        </div>
        <h2 class="text-4xl font-black text-slate-900 dark:text-white tracking-tight italic">FamSpace</h2>
        <p class="mt-3 text-sm font-medium text-slate-500 dark:text-slate-400">Selamat datang kembali di ekosistem keluarga Anda</p>
      </div>

      <div class="mt-8">
        <div class="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl py-10 px-8 shadow-2xl sm:rounded-3xl border border-white dark:border-white/10">
          <form class="space-y-6" @submit.prevent="handleLogin">
            <div>
              <label for="email" class="block text-xs font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-2">Email Address</label>
              <input v-model="email" id="email" type="email" required class="block w-full px-4 py-4 bg-slate-100/50 dark:bg-slate-800/50 border border-transparent focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-800 rounded-2xl text-slate-900 dark:text-white transition-all text-sm outline-none placeholder-slate-400 font-medium" placeholder="mama@famspace.id">
            </div>

            <div>
              <label for="password" class="block text-xs font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-2">Password</label>
              <input v-model="password" id="password" type="password" required class="block w-full px-4 py-4 bg-slate-100/50 dark:bg-slate-800/50 border border-transparent focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-800 rounded-2xl text-slate-900 dark:text-white transition-all text-sm outline-none placeholder-slate-400 font-medium" placeholder="••••••••">
            </div>

            <div v-if="error" class="p-4 bg-red-50 dark:bg-red-500/10 border border-red-100 dark:border-red-500/20 rounded-2xl">
              <p class="text-xs font-bold text-red-500 dark:text-red-400">{{ error }}</p>
            </div>

            <div>
              <button :disabled="loading" type="submit" class="w-full flex justify-center py-4 px-4 border border-transparent rounded-2xl shadow-lg shadow-indigo-500/30 text-sm font-black uppercase tracking-widest text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 focus:outline-none transition-all transform active:scale-95 disabled:opacity-50">
                <span v-if="loading">Mengotentikasi...</span>
                <span v-else>Masuk Sekarang</span>
              </button>
            </div>
          </form>

          <div class="mt-8 text-center">
            <p class="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
              Belum punya keluarga?
              <router-link to="/register" class="text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 underline decoration-2 underline-offset-4 ml-1">Bangun Sekarang</router-link>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)
const authStore = useAuthStore()
const router = useRouter()

const handleLogin = async () => {
  error.value = ''
  loading.value = true
  try {
    await authStore.login({
      email: email.value,
      password: password.value
    })
    router.push('/dashboard')
  } catch (err: any) {
    error.value = err.response?.data?.error || 'Kombinasi email dan password salah.'
  } finally {
    loading.value = false
  }
}
</script>