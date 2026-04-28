<template>
  <div class="space-y-6">
    <h2 class="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Pusat Persetujuan</h2>

    <div v-if="requests.length === 0" class="bg-white dark:bg-slate-900 rounded-[2.5rem] p-12 text-center border border-slate-100 dark:border-white/5 shadow-sm">
      <span class="text-6xl block mb-4">🎉</span>
      <h3 class="text-xl font-black text-slate-900 dark:text-white">Tidak ada permintaan pending</h3>
      <p class="text-slate-400 font-medium mt-2">Semua permintaan masuk sudah diproses.</p>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div v-for="req in requests" :key="req.id" class="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 shadow-sm border border-slate-100 dark:border-white/5 relative overflow-hidden group transition-all hover:shadow-xl hover:shadow-indigo-100/50">
        <div class="flex items-center mb-6">
          <div class="w-16 h-16 rounded-3xl bg-gradient-to-br from-indigo-400 to-indigo-600 flex items-center justify-center text-white text-2xl font-black shadow-lg">
            {{ req.requester?.name?.charAt(0) || 'U' }}
          </div>
          <div class="ml-4">
            <h3 class="text-lg font-black text-slate-900 dark:text-white leading-tight">{{ req.requester?.name }}</h3>
            <p class="text-xs text-slate-400 font-bold uppercase tracking-widest">{{ req.requester?.email }}</p>
          </div>
        </div>

        <div class="space-y-4 mb-8">
          <div class="flex justify-between items-center text-sm">
            <span class="text-slate-400 font-bold uppercase tracking-tighter">Status</span>
            <span class="px-3 py-1 bg-yellow-100 dark:bg-yellow-500/20 text-yellow-600 dark:text-yellow-400 rounded-full text-[10px] font-black uppercase">{{ req.status }}</span>
          </div>
          <div class="flex justify-between items-center text-sm">
            <span class="text-slate-400 font-bold uppercase tracking-tighter">Persetujuan</span>
            <span class="text-slate-900 dark:text-white font-black">{{ req.votes?.length || 0 }} Anggota Setuju</span>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <button @click="vote(req.id, 'reject')" :disabled="loading" class="py-3.5 bg-red-50 hover:bg-red-100 dark:bg-red-500/10 dark:hover:bg-red-500/20 text-red-500 dark:text-red-400 rounded-2xl font-black text-xs uppercase tracking-widest transition-all active:scale-95">Tolak</button>
          <button @click="vote(req.id, 'approve')" :disabled="loading" class="py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-indigo-200 dark:shadow-none transition-all active:scale-95">Setujui</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import api from '../services/api'
import { useAuthStore } from '../stores/auth'

const authStore = useAuthStore()
const requests = ref([])
const loading = ref(false)

async function fetchRequests() {
  try {
    // In a real app, you might want to fetch all pending requests for the family
    // For now, let's assume an endpoint exists or we fetch a list
    const res = await api.get('/approvals/pending') // I need to implement this endpoint
    requests.value = res.data.data
  } catch (e) {
    console.error(e)
  }
}

async function vote(requestId: string, decision: string) {
  loading.value = true
  try {
    await api.post(`/approvals/vote/${requestId}`, { decision })
    fetchRequests()
  } catch (e) {
    alert('Gagal memberikan suara')
  } finally {
    loading.value = false
  }
}

onMounted(fetchRequests)
</script>
