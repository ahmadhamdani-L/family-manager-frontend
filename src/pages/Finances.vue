<template>
  <div class="h-full flex flex-col pt-2 pb-6 space-y-8">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:justify-between md:items-end gap-6">
      <div>
        <h2 class="text-4xl font-black text-slate-900 dark:text-white tracking-tight">Keuangan Keluarga</h2>
        <p class="text-slate-500 dark:text-slate-400 mt-1 text-lg">Kelola anggaran dan pengeluaran bersama.</p>
      </div>
      <div class="flex flex-wrap gap-4">
        <button @click="showBudgetModal = true" class="bg-white dark:bg-slate-900 border-2 border-indigo-100 dark:border-indigo-500/20 text-indigo-700 dark:text-indigo-400 px-6 py-3 rounded-2xl hover:bg-indigo-50 dark:hover:bg-indigo-500/10 hover:border-indigo-200 dark:hover:border-indigo-500/30 text-sm font-bold transition-all shadow-sm flex items-center group">
           <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg> 
           Atur Anggaran
        </button>
        <button @click="showTransactionModal = true" class="bg-indigo-600 text-white px-6 py-3 rounded-2xl hover:bg-indigo-700 shadow-xl shadow-indigo-200 dark:shadow-none text-sm font-bold transition-all active:scale-95 flex items-center group">
          <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg> 
          Catat Transaksi
        </button>
      </div>
    </div>

    <!-- Summary Cards -->
    <div v-if="financeStore.summary" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <div class="bg-white dark:bg-slate-900 p-6 rounded-[2rem] shadow-sm border border-slate-100 dark:border-white/5 relative overflow-hidden group">
        <h3 class="text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest relative z-10">Pemasukan</h3>
        <p class="text-2xl font-black text-blue-500 relative z-10">Rp {{ formatCurrency(financeStore.summary.total_income) }}</p>
      </div>
      <div class="bg-white dark:bg-slate-900 p-6 rounded-[2rem] shadow-sm border border-slate-100 dark:border-white/5 relative overflow-hidden group">
        <h3 class="text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest relative z-10">Pengeluaran</h3>
        <p class="text-2xl font-black text-rose-500 relative z-10">Rp {{ formatCurrency(financeStore.summary.total_expense) }}</p>
      </div>
      <div class="bg-white dark:bg-slate-900 p-6 rounded-[2rem] shadow-sm border border-slate-100 dark:border-white/5 relative overflow-hidden group">
        <h3 class="text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest relative z-10">Anggaran</h3>
        <p class="text-2xl font-black text-indigo-500 relative z-10">Rp {{ formatCurrency(financeStore.summary.budget) }}</p>
      </div>
      <div class="bg-indigo-600 p-6 rounded-[2rem] shadow-lg relative overflow-hidden text-white">
        <h3 class="text-[10px] font-black uppercase tracking-widest opacity-80 mb-2 relative z-10">Sisa Saldo</h3>
        <p class="text-3xl font-black relative z-10">Rp {{ formatCurrency(financeStore.summary.balance) }}</p>
      </div>
    </div>

    <!-- Main Content Area -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Categories -->
      <div class="lg:col-span-1 bg-white dark:bg-slate-900 shadow-sm rounded-[2.5rem] border border-slate-100 dark:border-white/5 flex flex-col h-[500px]">
        <div class="px-8 py-6 border-b border-slate-50 dark:border-white/5 flex justify-between items-center bg-slate-50/50 dark:bg-white/5">
          <h3 class="font-black text-slate-900 dark:text-white uppercase tracking-widest text-[10px]">Kategori</h3>
          <button @click="showCategoryModal = true" class="text-[10px] text-indigo-600 font-black uppercase tracking-widest">+ Tambah</button>
        </div>
        <div class="p-4 overflow-y-auto custom-scrollbar">
          <div v-for="cat in financeStore.categories" :key="cat.id" class="flex justify-between items-center p-4 rounded-2xl hover:bg-slate-50 dark:hover:bg-white/5 transition-all mb-2 border border-transparent hover:border-slate-100 dark:hover:border-white/5 group">
            <span class="font-bold text-slate-700 dark:text-slate-300">{{ cat.name }}</span>
            <span :class="cat.type === 'income' ? 'text-blue-500' : 'text-rose-500'" class="text-[9px] font-black uppercase tracking-widest px-3 py-1 bg-slate-100 dark:bg-white/5 rounded-full">{{ cat.type }}</span>
          </div>
        </div>
      </div>

      <!-- Transactions (Placeholder for list) -->
      <div class="lg:col-span-2 bg-white dark:bg-slate-900 shadow-sm rounded-[2.5rem] border border-slate-100 dark:border-white/5 flex flex-col p-10 items-center justify-center text-center">
          <div class="w-24 h-24 bg-indigo-50 dark:bg-indigo-500/10 rounded-3xl flex items-center justify-center mb-6">
              <svg class="w-12 h-12 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>
          </div>
          <h3 class="text-2xl font-black text-slate-900 dark:text-white mb-2">Analisis Keuangan</h3>
          <p class="text-slate-500 max-w-sm">Lihat detail pengeluaran dan pemasukan Anda di sini segera setelah Anda mencatat transaksi.</p>
      </div>
    </div>

    <!-- Modals -->
    <!-- Add Transaction Modal -->
    <div v-if="showTransactionModal" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" @click="showTransactionModal = false"></div>
      <div class="bg-white dark:bg-slate-900 w-full max-w-lg rounded-[2.5rem] p-8 relative z-10 shadow-2xl border border-slate-100 dark:border-white/10 overflow-y-auto max-h-[90vh] custom-scrollbar">
        <h3 class="text-2xl font-black text-slate-900 dark:text-white mb-8">Catat Transaksi</h3>
        
        <form @submit.prevent="submitTransaction" class="space-y-6">
          <div class="grid grid-cols-2 gap-4">
            <div class="col-span-2">
                <label class="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Kategori</label>
                <select v-model="transactionForm.category_id" required class="w-full bg-slate-50 dark:bg-white/5 border-transparent focus:border-indigo-500 focus:ring-0 rounded-2xl py-3 px-4 font-medium text-slate-900 dark:text-white">
                    <option v-for="cat in financeStore.categories" :key="cat.id" :value="cat.id">{{ cat.name }} ({{ cat.type }})</option>
                </select>
            </div>
            <div>
                <label class="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Jumlah (Rp)</label>
                <input v-model.number="transactionForm.amount" type="number" required class="w-full bg-slate-50 dark:bg-white/5 border-transparent focus:border-indigo-500 focus:ring-0 rounded-2xl py-3 px-4 font-medium text-slate-900 dark:text-white" placeholder="0">
            </div>
            <div>
                <label class="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Tanggal</label>
                <input v-model="transactionForm.transaction_date" type="date" required class="w-full bg-slate-50 dark:bg-white/5 border-transparent focus:border-indigo-500 focus:ring-0 rounded-2xl py-3 px-4 font-medium text-slate-900 dark:text-white">
            </div>
          </div>

          <div>
            <label class="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Keterangan</label>
            <input v-model="transactionForm.description" type="text" class="w-full bg-slate-50 dark:bg-white/5 border-transparent focus:border-indigo-500 focus:ring-0 rounded-2xl py-3 px-4 font-medium text-slate-900 dark:text-white" placeholder="Beli apa hari ini?">
          </div>

          <!-- Split Expense Toggle -->
          <div class="pt-4">
            <div class="flex items-center justify-between p-4 bg-slate-50 dark:bg-white/5 rounded-2xl">
                <div>
                    <h4 class="text-sm font-black text-slate-900 dark:text-white tracking-tight">Split Expense?</h4>
                    <p class="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Bagi pengeluaran dengan anggota lain</p>
                </div>
                <button type="button" @click="isSplit = !isSplit" :class="isSplit ? 'bg-indigo-600' : 'bg-slate-300'" class="w-12 h-6 rounded-full relative transition-colors">
                    <div :class="isSplit ? 'translate-x-6' : 'translate-x-1'" class="absolute top-1 w-4 h-4 bg-white rounded-full transition-transform"></div>
                </button>
            </div>

            <transition name="pop">
                <div v-if="isSplit" class="mt-4 space-y-4 p-4 border-2 border-dashed border-slate-100 dark:border-white/5 rounded-3xl">
                    <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Pilih Anggota & Jumlah</p>
                    <div v-for="member in memberStore.members" :key="member.id" class="flex items-center space-x-3">
                        <input type="checkbox" :value="member.id" v-model="selectedMembers" class="w-5 h-5 rounded-lg border-slate-200 text-indigo-600 focus:ring-indigo-500">
                        <span class="flex-1 text-sm font-bold text-slate-700 dark:text-slate-300">{{ member.name }}</span>
                        <input v-if="selectedMembers.includes(member.id)" type="number" v-model.number="splits[member.id]" class="w-24 bg-slate-50 dark:bg-white/5 border-transparent focus:border-indigo-500 focus:ring-0 rounded-xl py-1 px-3 text-xs font-bold text-slate-900 dark:text-white" placeholder="Amount">
                    </div>
                </div>
            </transition>
          </div>

          <div class="flex gap-4 pt-4">
            <button type="button" @click="showTransactionModal = false" class="flex-1 py-4 bg-slate-100 dark:bg-white/5 text-slate-500 rounded-2xl font-black text-xs uppercase tracking-widest">Batal</button>
            <button type="submit" :disabled="submitting" class="flex-2 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-indigo-200 dark:shadow-none transition-all active:scale-95">
                {{ submitting ? 'Menyimpan...' : 'Simpan Transaksi' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useFinanceStore } from '../stores/financeStore'
import { useMemberStore } from '../stores/memberStore'
import { useNotificationStore } from '../stores/notification'

const financeStore = useFinanceStore()
const memberStore = useMemberStore()
const notificationStore = useNotificationStore()

const showTransactionModal = ref(false)
const showBudgetModal = ref(false)
const showCategoryModal = ref(false)
const submitting = ref(false)

const isSplit = ref(false)
const selectedMembers = ref<string[]>([])
const splits = ref<Record<string, number>>({})

const transactionForm = ref({
  category_id: '',
  amount: 0,
  transaction_date: new Date().toISOString().split('T')[0],
  description: ''
})

onMounted(async () => {
  await financeStore.fetchCategories()
  await financeStore.fetchSummary()
  await memberStore.fetchMembers()
})

function formatCurrency(val: number) {
  return new Intl.NumberFormat('id-ID').format(val || 0)
}

async function submitTransaction() {
  submitting.value = true
  try {
    const res = await financeStore.createTransaction(transactionForm.value)
    
    if (isSplit.value && selectedMembers.value.length > 0) {
      const splitData = selectedMembers.value.map(mid => ({
        user_id: mid,
        amount: splits.value[mid] || 0
      }))
      await financeStore.splitTransaction(res.id, splitData)
    }
    
    notificationStore.success('Transaksi berhasil disimpan!')
    showTransactionModal.value = false
    resetForm()
  } catch (e) {
    notificationStore.error('Gagal menyimpan transaksi')
  } finally {
    submitting.value = false
  }
}

function resetForm() {
    transactionForm.value = {
        category_id: '',
        amount: 0,
        transaction_date: new Date().toISOString().split('T')[0],
        description: ''
    }
    isSplit.value = false
    selectedMembers.value = []
    splits.value = {}
}

watch(selectedMembers, (newMembers) => {
    // Distribute equally by default if splits are not manually touched? 
    // For now just keep it simple
})
</script>
