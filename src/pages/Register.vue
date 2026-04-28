<template>
  <div class="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans transition-colors duration-500 overflow-x-hidden">
    <!-- Abstract decor ... (same as original) -->

    <div class="sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4">
      <div class="text-center">
        <h2 class="text-4xl font-black text-slate-900 dark:text-white tracking-tight italic">Bangun FamSpace</h2>
        <p class="mt-3 text-sm font-medium text-slate-500 dark:text-slate-400">Hubungkan keluarga Anda dalam satu ekosistem cerdas</p>
      </div>

      <div class="mt-8">
        <div class="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl py-10 px-8 shadow-2xl sm:rounded-3xl border border-white dark:border-white/10">
          <form class="space-y-6" @submit.prevent="handleRegister">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="space-y-6">
                <div>
                  <label for="familyName" class="block text-xs font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-2">Nama Keluarga</label>
                  <input v-model="form.familyName" id="familyName" type="text" required class="block w-full px-4 py-3 bg-slate-100/50 dark:bg-slate-800/50 border border-transparent focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-800 rounded-2xl text-slate-900 dark:text-white transition-all text-sm outline-none font-medium" placeholder="Keluarga Harapan">
                </div>
                <div>
                  <label for="userName" class="block text-xs font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-2">Nama Anda</label>
                  <input v-model="form.userName" id="userName" type="text" required class="block w-full px-4 py-3 bg-slate-100/50 dark:bg-slate-800/50 border border-transparent focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-800 rounded-2xl text-slate-900 dark:text-white transition-all text-sm outline-none font-medium" placeholder="Siti Aminah">
                </div>
              </div>
              <div class="space-y-6">
                <div>
                  <label for="email" class="block text-xs font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-2">Email</label>
                  <input v-model="form.email" id="email" type="email" required class="block w-full px-4 py-3 bg-slate-100/50 dark:bg-slate-800/50 border border-transparent focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-800 rounded-2xl text-slate-900 dark:text-white transition-all text-sm outline-none font-medium" placeholder="siti@email.com">
                </div>
                <div>
                  <label for="password" class="block text-xs font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-2">Password</label>
                  <input v-model="form.password" id="password" type="password" required class="block w-full px-4 py-3 bg-slate-100/50 dark:bg-slate-800/50 border border-transparent focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-800 rounded-2xl text-slate-900 dark:text-white transition-all text-sm outline-none font-medium" placeholder="minimal 6 karakter">
                </div>
              </div>
            </div>

            <!-- Ecosystem Specifics -->
            <div class="pt-4 border-t border-slate-100 dark:border-white/5">
              <p class="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-500 mb-4 text-center">Konfigurasi Ekosistem</p>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-[10px] font-black uppercase text-slate-400 mb-2">Posisi Keluarga</label>
                  <select v-model="form.familyPosition" class="block w-full px-4 py-3 bg-slate-100/50 dark:bg-slate-800/50 border-none rounded-xl text-xs font-bold text-slate-700 dark:text-white outline-none">
                    <option value="Father">Ayah</option>
                    <option value="Mother">Ibu</option>
                    <option value="Elder Child">Anak Sulung</option>
                  </select>
                </div>
                <div>
                  <label class="block text-[10px] font-black uppercase text-slate-400 mb-2">Agama (Opsional)</label>
                  <select v-model="form.religion" class="block w-full px-4 py-3 bg-slate-100/50 dark:bg-slate-800/50 border-none rounded-xl text-xs font-bold text-slate-700 dark:text-white outline-none">
                    <option value="Islam">Islam</option>
                    <option value="Christianity">Kristen</option>
                    <option value="Other">Lainnya</option>
                  </select>
                </div>
              </div>
            </div>

            <div v-if="error" class="p-4 bg-red-50 dark:bg-red-500/10 border border-red-100 dark:border-red-500/20 rounded-2xl">
              <p class="text-xs font-bold text-red-500 dark:text-red-400">{{ error }}</p>
            </div>

            <div>
              <button :disabled="loading" type="submit" class="w-full flex justify-center py-4 px-4 border border-transparent rounded-2xl shadow-lg shadow-indigo-500/30 text-sm font-black uppercase tracking-widest text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 focus:outline-none transition-all transform active:scale-95 disabled:opacity-50">
                <span v-if="loading">Membangun...</span>
                <span v-else>Aktifkan Ekosistem</span>
              </button>
            </div>
          </form>

          <div class="mt-8 text-center">
            <p class="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
              Sudah punya akses?
              <router-link to="/login" class="text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 underline decoration-2 underline-offset-4 ml-1">Masuk Sini</router-link>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const form = reactive({
  familyName: '',
  userName: '',
  email: '',
  password: '',
  familyPosition: 'Mother',
  religion: 'Islam',
  maritalStatus: 'Married'
})

const error = ref('')
const loading = ref(false)

const handleRegister = async () => {
  error.value = ''
  loading.value = true
  try {
    await authStore.register({ ...form })
    router.push('/dashboard')
  } catch (err: any) {
    error.value = err.response?.data?.error || 'Gagal melakukan registrasi ekosistem.'
  } finally {
    loading.value = false
  }
}
</script>
