<template>
  <div class="h-full flex flex-col pt-2 pb-6">
    <div class="flex justify-between items-end mb-8">
      <div>
        <h2 class="text-4xl font-black text-gray-900 dark:text-white tracking-tight">🍳 Dapur Ibu</h2>
        <p class="text-gray-600 dark:text-slate-300 mt-1 text-lg">Asisten pintar untuk menentukan menu keluarga hari ini!</p>
      </div>
    </div>

    <div class="grid lg:grid-cols-2 gap-8 flex-1">
      <!-- AI Recommendation Section -->
      <div class="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-[2.5rem] p-8 flex flex-col justify-center items-center text-white shadow-2xl relative overflow-hidden transition-all group">
        <div class="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div class="absolute w-64 h-64 bg-white/20 blur-3xl rounded-full top-0 left-0 mix-blend-overlay"></div>
        
        <div v-if="!recommendation" class="relative z-10 flex flex-col items-center min-h-[300px] justify-center text-center">
            <div class="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mb-6 shadow-inner ring-4 ring-white/10 backdrop-blur-sm">
                <span class="text-5xl">🪄</span>
            </div>
            <h3 class="text-2xl font-black mb-2">Bingung Masak Apa?</h3>
            <p class="text-indigo-100 mb-6 max-w-sm">Beritahu asisten ML kami bahan apa saja yang Anda miliki di kulkas saat ini.</p>
            
            <input v-model="ingredients" type="text" placeholder="Cth: ayam, telur, bawang" @keyup.enter="generateRecommendation" class="w-full max-w-xs bg-white/10 border border-white/20 text-white placeholder-white/50 rounded-2xl px-5 py-3 mb-6 focus:outline-none focus:ring-2 focus:ring-white/50 shadow-inner text-center font-bold">
            
            <button @click="generateRecommendation" :disabled="loading || !ingredients" class="bg-white text-indigo-600 hover:bg-indigo-50 px-8 py-4 rounded-2xl font-black tracking-widest uppercase shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center disabled:opacity-50 disabled:grayscale">
                <span v-if="loading" class="animate-spin w-5 h-5 border-2 border-indigo-600 border-t-transparent rounded-full mr-3"></span>
                <span v-else class="mr-2">🔮</span>
                {{ loading ? 'Mencari Resep...' : 'Generate Menu (ML)' }}
            </button>
        </div>

        <div v-else class="relative z-10 flex flex-col items-center min-h-[300px] justify-center text-center w-full animate-fade-in py-6">
            <div v-if="recommendation.image_url" class="w-full h-56 md:h-64 rounded-[2rem] mb-8 border-4 border-white/20 shadow-2xl overflow-hidden shrink-0 relative transition-all duration-500 hover:scale-[1.02]">
                <img :src="recommendation.image_url" class="absolute inset-0 w-full h-full object-cover" alt="Rekomendasi Menu" />
            </div>
             <div v-else class="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4 shadow-inner ring-2 ring-white/10 backdrop-blur-sm">
                <span class="text-3xl">🍲</span>
            </div>
            
            <span class="text-[10px] uppercase tracking-widest font-black text-indigo-100 bg-black/20 px-3 py-1 rounded-full mb-4">RECOMMENDATION READY</span>
            <h3 class="text-3xl md:text-4xl font-black mb-4 leading-tight drop-shadow-md">{{ recommendation.dish_name }}</h3>
            <p class="text-indigo-50 mb-6 max-w-sm text-lg font-medium leading-relaxed">{{ recommendation.description }}</p>
            
            <!-- Bahan-Bahan -->
            <div v-if="recommendation.ingredients && recommendation.ingredients.length > 0" class="w-full max-w-md text-left mb-4 bg-black/20 rounded-2xl p-6 border border-white/10 shadow-inner">
                <h4 class="font-black text-xl mb-4 text-white flex items-center border-b border-white/10 pb-3">
                    <span class="mr-2">🫑</span> Bahan-Bahan:
                </h4>
                <ul class="grid grid-cols-2 gap-3">
                    <li v-for="(item, i) in recommendation.ingredients" :key="i" class="flex items-center text-indigo-50 text-sm font-medium">
                        <span class="w-2 h-2 bg-emerald-400 rounded-full mr-2 shrink-0"></span>
                        <span>{{ item }}</span>
                    </li>
                </ul>
            </div>

            <!-- Langkah Pembuatan -->
            <div v-if="recommendation.recipe_steps && recommendation.recipe_steps.length > 0" class="w-full max-w-md text-left mb-10 bg-black/20 rounded-2xl p-6 border border-white/10 shadow-inner">
                <h4 class="font-black text-xl mb-4 text-white flex items-center border-b border-white/10 pb-3">
                    <span class="mr-2">🧑‍🍳</span> Langkah Pembuatan:
                </h4>
                <ul class="space-y-4">
                    <li v-for="(step, i) in recommendation.recipe_steps" :key="i" class="flex items-start text-indigo-50 text-sm font-medium">
                        <span class="font-black text-indigo-900 bg-white rounded-full w-6 h-6 flex items-center justify-center shrink-0 mr-3 mt-0.5 text-xs shadow-md">{{ i + 1 }}</span>
                        <span class="leading-relaxed">{{ step }}</span>
                    </li>
                </ul>
            </div>
            
            <div class="flex gap-4 w-full justify-center">
                <button @click="generateRecommendation" :disabled="loading" class="p-4 bg-black/20 hover:bg-black/30 text-white rounded-2xl font-black transition-all" title="Kocok Ulang">
                    <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                </button>
                <button @click="cookDish" :disabled="cooking" class="bg-gradient-to-r from-emerald-400 to-teal-500 text-white px-8 py-4 rounded-2xl font-black tracking-widest uppercase shadow-[0_10px_20px_-10px_rgba(16,185,129,0.5)] hover:scale-105 active:scale-95 transition-all flex items-center flex-1 justify-center">
                     <span v-if="cooking" class="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-3"></span>
                     <span v-else class="mr-2">🍳</span>
                     {{ cooking ? 'Mengabari Keluarga...' : 'Ya, Masak Ini!' }}
                </button>
            </div>
        </div>
      </div>

      <!-- Info panel -->
      <div class="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-gray-100 dark:border-white/5 shadow-sm p-8 flex flex-col justify-center">
        <h3 class="text-2xl font-black text-gray-900 dark:text-white mb-6">Cara Kerja Fitur Pintar</h3>
        <ul class="space-y-6">
            <li class="flex items-start">
                <div class="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mr-4 flex-shrink-0">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                </div>
                <div>
                    <h4 class="font-bold text-gray-800 dark:text-slate-200">1. Generate Rekomendasi</h4>
                    <p class="text-sm text-gray-500 dark:text-slate-400 mt-1">Sistem kami (Mock ML) akan mencari resep masakan yang bervariasi setiap harinya agar keluarga tidak bosan.</p>
                </div>
            </li>
             <li class="flex items-start">
                <div class="w-10 h-10 rounded-xl bg-pink-50 dark:bg-pink-500/10 flex items-center justify-center text-pink-600 dark:text-pink-400 mr-4 flex-shrink-0">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"></path></svg>
                </div>
                <div>
                    <h4 class="font-bold text-gray-800 dark:text-slate-200">2. Siarkan ke Keluarga</h4>
                    <p class="text-sm text-gray-500 dark:text-slate-400 mt-1">Tekan tombol 'Ya, Masak Ini!' dan seluruh anggota keluarga akan menerima Notifikasi bahwa Ibu akan memasak menu tersebut.</p>
                </div>
            </li>
             <li class="flex items-start">
                <div class="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mr-4 flex-shrink-0">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"></path></svg>
                </div>
                <div>
                    <h4 class="font-bold text-gray-800 dark:text-slate-200">3. Menunggu Waktu Makan</h4>
                    <p class="text-sm text-gray-500 dark:text-slate-400 mt-1">Keluarga tidak perlu bertanya-tanya lagi masakan apa yang akan disajikan hari ini.</p>
                </div>
            </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import api from '../services/api'
import { useNotificationStore } from '../stores/notification'

const toastStore = useNotificationStore()

const ingredients = ref('')
const recommendation = ref<{ dish_name: string; description: string; image_url: string; ingredients?: string[]; recipe_steps?: string[] } | null>(null)
const loading = ref(false)
const cooking = ref(false)

const generateRecommendation = async () => {
    if (!ingredients.value) {
        toastStore.error('Mohon masukkan bahan masakan!')
        return
    }
    
    loading.value = true
    try {
        const res = await api.get('/kitchen/recommend', { params: { ingredients: ingredients.value } })
        recommendation.value = res.data
    } catch (e: any) {
        toastStore.error(e.response?.data?.error || 'Failed to get recommendation')
    } finally {
        loading.value = false
    }
}

const cookDish = async () => {
    if (!recommendation.value) return
    cooking.value = true
    try {
        await api.post('/kitchen/cook', { dish_name: recommendation.value.dish_name })
        toastStore.success(`Berhasil! Semua anggota keluarga telah diberi tahu bahwa Anda akan memasak ${recommendation.value.dish_name}.`)
        setTimeout(() => {
            recommendation.value = null
        }, 3000)
    } catch (e: any) {
        toastStore.error(e.response?.data?.error || 'Gagal mengirim notifikasi')
    } finally {
        cooking.value = false
    }
}
</script>

<style scoped>
.animate-fade-in {
    animation: fadeIn 0.5s ease-out forwards;
}

@keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
}
</style>
