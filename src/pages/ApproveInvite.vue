<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../services/api'

const route = useRoute()
const router = useRouter()
const isLoading = ref(true)
const isSuccess = ref(false)
const errorMessage = ref('')

onMounted(async () => {
  const token = route.query.token as string
  if (!token) {
    isLoading.value = false
    errorMessage.value = 'Token tidak valid atau tidak ditemukan.'
    return
  }

  try {
    const res = await api.post('/auth/verify-invite', { token })
    isSuccess.value = true
  } catch (err: any) {
    errorMessage.value = err.response?.data?.error || 'Gagal memverifikasi akun. Token mungkin kadaluarsa.'
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-black flex items-center justify-center p-4">
    <div class="max-w-md w-full bg-white/10 backdrop-blur-3xl border border-white/20 p-8 rounded-3xl shadow-2xl space-y-6 text-center">
      
      <div v-if="isLoading" class="flex flex-col items-center justify-center space-y-4">
        <div class="w-16 h-16 border-4 border-indigo-400 border-t-transparent rounded-full animate-spin"></div>
        <h2 class="text-xl font-bold text-white">Memverifikasi Akun...</h2>
        <p class="text-indigo-200">Mohon tunggu sebentar.</p>
      </div>

      <div v-else-if="isSuccess" class="flex flex-col items-center justify-center space-y-6">
        <div class="w-20 h-20 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center">
          <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
          </svg>
        </div>
        <div>
          <h2 class="text-3xl font-black text-white mb-2">Verifikasi Sukses!</h2>
          <p class="text-indigo-200">Akun Anda telah aktif. Anda sekarang dapat masuk ke aplikasi Family Manager menggunakan email dan password yang Anda buat.</p>
        </div>
        <button 
          @click="router.push('/login')" 
          class="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold py-3 px-4 rounded-xl transition duration-300 transform hover:scale-105"
        >
          Lanjut ke Halaman Login
        </button>
      </div>

      <div v-else class="flex flex-col items-center justify-center space-y-6">
        <div class="w-20 h-20 bg-red-500/20 text-red-500 rounded-full flex items-center justify-center">
          <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </div>
        <div>
          <h2 class="text-3xl font-black text-white mb-2">Verifikasi Gagal</h2>
          <p class="text-red-200">{{ errorMessage }}</p>
        </div>
        <button 
          @click="router.push('/login')" 
          class="w-full bg-white/10 hover:bg-white/20 text-white font-bold py-3 px-4 rounded-xl transition duration-300"
        >
          Kembali ke Halaman Login
        </button>
      </div>

    </div>
  </div>
</template>
