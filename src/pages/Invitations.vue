<template>
  <div class="space-y-6">
    <div class="flex justify-between items-center">
      <h2 class="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Undangan Keluarga</h2>
      <button @click="showAddModal = true" class="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold shadow-lg shadow-indigo-200 dark:shadow-none transition-all active:scale-95 flex items-center">
        <span class="mr-2 text-xl">+</span> Kirim Undangan
      </button>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div v-for="stat in stats" :key="stat.label" class="bg-white dark:bg-slate-900 p-6 rounded-[2rem] shadow-sm border border-slate-100 dark:border-white/5 flex items-center">
        <div class="w-12 h-12 rounded-2xl flex items-center justify-center mr-4" :class="stat.bg">
          <span class="text-2xl">{{ stat.emoji }}</span>
        </div>
        <div>
          <p class="text-xs font-bold text-slate-400 uppercase tracking-widest">{{ stat.label }}</p>
          <p class="text-2xl font-black text-slate-900 dark:text-white">{{ stat.value }}</p>
        </div>
      </div>
    </div>

    <!-- Invitation List -->
    <div class="bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-sm border border-slate-100 dark:border-white/5 overflow-hidden">
      <div class="p-6 border-b border-slate-50 dark:border-white/5">
        <h3 class="font-black text-slate-900 dark:text-white">Riwayat Undangan</h3>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left">
          <thead>
            <tr class="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50 dark:bg-white/5">
              <th class="px-6 py-4">Target</th>
              <th class="px-6 py-4">Role</th>
              <th class="px-6 py-4">Status</th>
              <th class="px-6 py-4">Tanggal</th>
              <th class="px-6 py-4 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-50 dark:divide-white/5">
            <tr v-for="inv in invitations" :key="inv.id" class="hover:bg-slate-50/50 dark:hover:bg-white/5 transition-colors">
              <td class="px-6 py-4">
                <p class="font-bold text-slate-900 dark:text-white">{{ inv.email || inv.phone }}</p>
                <p class="text-[10px] text-slate-400 font-medium">{{ inv.email ? 'Email' : 'WhatsApp' }}</p>
              </td>
              <td class="px-6 py-4">
                <span class="px-3 py-1 bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 rounded-full text-[10px] font-black uppercase">{{ inv.target_role }}</span>
              </td>
              <td class="px-6 py-4">
                <span :class="statusClass(inv.status)" class="px-3 py-1 rounded-full text-[10px] font-black uppercase">{{ inv.status }}</span>
              </td>
              <td class="px-6 py-4 text-xs font-medium text-slate-500">{{ formatDate(inv.created_at) }}</td>
              <td class="px-6 py-4 text-right">
                <button v-if="inv.phone" @click="shareWA(inv)" class="p-2 text-green-500 hover:bg-green-50 dark:hover:bg-green-500/10 rounded-xl transition-colors">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.481 8.412-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Add Modal -->
    <div v-if="showAddModal" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" @click="showAddModal = false"></div>
      <div class="bg-white dark:bg-slate-900 w-full max-w-md rounded-[2.5rem] p-8 relative z-10 shadow-2xl border border-slate-100 dark:border-white/10">
        <h3 class="text-2xl font-black text-slate-900 dark:text-white mb-6">Kirim Undangan</h3>
        
        <form @submit.prevent="sendInvitation" class="space-y-4">
          <div>
            <label class="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Metode</label>
            <div class="grid grid-cols-2 gap-2">
              <button type="button" @click="form.type = 'email'" :class="form.type === 'email' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'bg-slate-100 dark:bg-white/5 text-slate-500'" class="py-3 rounded-2xl font-bold transition-all">Email</button>
              <button type="button" @click="form.type = 'phone'" :class="form.type === 'phone' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'bg-slate-100 dark:bg-white/5 text-slate-500'" class="py-3 rounded-2xl font-bold transition-all">WhatsApp</button>
            </div>
          </div>

          <div v-if="form.type === 'email'">
            <label class="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Email</label>
            <input v-model="form.email" type="email" class="w-full bg-slate-50 dark:bg-white/5 border-transparent focus:border-indigo-500 focus:ring-0 rounded-2xl py-3 px-4 font-medium text-slate-900 dark:text-white" placeholder="contoh@email.com" required>
          </div>

          <div v-else>
            <label class="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Nomor WhatsApp</label>
            <input v-model="form.phone" type="text" class="w-full bg-slate-50 dark:bg-white/5 border-transparent focus:border-indigo-500 focus:ring-0 rounded-2xl py-3 px-4 font-medium text-slate-900 dark:text-white" placeholder="628123456789" required>
          </div>

          <div>
            <label class="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Role Target</label>
            <select v-model="form.target_role" class="w-full bg-slate-50 dark:bg-white/5 border-transparent focus:border-indigo-500 focus:ring-0 rounded-2xl py-3 px-4 font-medium text-slate-900 dark:text-white appearance-none">
              <option value="INTI">Keluarga Inti</option>
              <option value="EXTENDED">Keluarga Besar</option>
              <option value="EXTERNAL">External</option>
            </select>
          </div>

          <button type="submit" :disabled="loading" class="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black shadow-lg shadow-indigo-200 dark:shadow-none transition-all active:scale-95 disabled:opacity-50 mt-4">
            {{ loading ? 'Mengirim...' : 'Kirim Sekarang' }}
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import api from '../services/api'
import { useAuthStore } from '../stores/auth'

const authStore = useAuthStore()
const invitations = ref([])
const loading = ref(false)
const showAddModal = ref(false)

const form = ref({
  type: 'email',
  email: '',
  phone: '',
  target_role: 'EXTENDED'
})

const stats = computed(() => [
  { label: 'Terkirim', value: invitations.value.filter(i => i.status === 'sent').length, emoji: '📨', bg: 'bg-blue-100 dark:bg-blue-500/20 text-blue-600' },
  { label: 'Dibuka', value: invitations.value.filter(i => i.status === 'opened').length, emoji: '👀', bg: 'bg-yellow-100 dark:bg-yellow-500/20 text-yellow-600' },
  { label: 'Bergabung', value: invitations.value.filter(i => i.status === 'joined').length, emoji: '✅', bg: 'bg-green-100 dark:bg-green-500/20 text-green-600' }
])

async function fetchInvitations() {
  try {
    const res = await api.get('/invitations')
    invitations.value = res.data.data
  } catch (e) {
    console.error(e)
  }
}

async function sendInvitation() {
  loading.value = true
  try {
    const payload = {
      email: form.value.type === 'email' ? form.value.email : '',
      phone: form.value.type === 'phone' ? form.value.phone : '',
      target_role: form.value.target_role
    }
    await api.post('/invitations/send', payload)
    showAddModal.value = false
    fetchInvitations()
    
    // Clear form
    form.value.email = ''
    form.value.phone = ''
  } catch (e) {
    alert('Gagal mengirim undangan')
  } finally {
    loading.value = false
  }
}

function shareWA(inv: any) {
  const message = `Halo! Kamu diundang bergabung ke Keluarga di Family Manager. Klik link ini untuk bergabung: http://localhost:5173/join/${inv.token}`
  window.open(`https://wa.me/${inv.phone}?text=${encodeURIComponent(message)}`, '_blank')
}

function statusClass(status: string) {
  switch (status) {
    case 'joined': return 'bg-green-100 text-green-600 dark:bg-green-500/20 dark:text-green-400'
    case 'opened': return 'bg-yellow-100 text-yellow-600 dark:bg-yellow-500/20 dark:text-yellow-400'
    default: return 'bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400'
  }
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
}

onMounted(fetchInvitations)
</script>
