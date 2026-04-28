<template>
  <div class="h-full flex flex-col pt-2 pb-6">
    <!-- Header -->
    <div class="flex justify-between items-end mb-8">
      <div>
        <h2 class="text-4xl font-black text-gray-900 dark:text-white tracking-tight">💍 Marriage Planner</h2>
        <p class="text-gray-600 dark:text-slate-300 mt-1 text-lg">
          {{ store.completedCount }}/{{ store.totalCount }} milestones reached
        </p>
      </div>
      <button @click="showModal = true" class="bg-gradient-to-r from-rose-500 to-pink-600 text-white px-6 py-3 rounded-2xl hover:from-rose-400 hover:to-pink-500 shadow-xl shadow-pink-500/20 text-sm font-bold transition-all transform hover:-translate-y-1 active:scale-95 flex items-center group">
        <svg class="w-5 h-5 mr-2 group-hover:rotate-90 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4"/>
        </svg>
        Add Milestone
      </button>
    </div>

    <!-- Progress Bar -->
    <div v-if="store.totalCount > 0" class="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-gray-100 dark:border-white/5 shadow-sm mb-8">
      <div class="flex justify-between items-center mb-3">
        <span class="text-xs font-black uppercase tracking-widest text-gray-600 dark:text-slate-400">Overall Progress</span>
        <span class="text-sm font-black text-pink-600 dark:text-pink-400">{{ Math.round((store.completedCount / store.totalCount) * 100) }}%</span>
      </div>
      <div class="h-2.5 bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
        <div class="h-full bg-gradient-to-r from-rose-500 to-pink-500 rounded-full transition-all duration-700"
          :style="{ width: `${(store.completedCount / store.totalCount) * 100}%` }"></div>
      </div>
    </div>

    <!-- Loading -->
    <div v-if="store.loading" class="flex items-center justify-center py-24">
      <div class="w-8 h-8 border-4 border-pink-500/30 border-t-pink-500 rounded-full animate-spin"></div>
    </div>

    <!-- Plans List -->
    <div v-else class="space-y-4">
      <div v-for="plan in store.plans" :key="plan.id"
        class="flex items-start gap-4 p-6 rounded-2xl border transition-all group"
        :class="plan.is_done ? 'bg-pink-50/50 dark:bg-pink-500/5 border-pink-100 dark:border-pink-500/10' : 'bg-white dark:bg-slate-900 border-gray-100 dark:border-white/5 hover:shadow-xl hover:border-pink-200 dark:hover:border-pink-500/20'">
        <!-- Checkbox -->
        <button @click="store.togglePlan(plan.id, !plan.is_done)"
          class="w-8 h-8 rounded-xl border-2 flex-shrink-0 flex items-center justify-center transition-all mt-0.5"
          :class="plan.is_done ? 'bg-pink-500 border-pink-500 shadow-lg shadow-pink-500/30' : 'border-gray-300 dark:border-slate-600 hover:border-pink-400'">
          <svg v-if="plan.is_done" class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
          </svg>
        </button>

        <!-- Content -->
        <div class="flex-1 min-w-0">
          <h4 class="font-black text-lg leading-tight" :class="plan.is_done ? 'text-gray-400 dark:text-slate-500 line-through' : 'text-gray-900 dark:text-white'">
            {{ plan.title }}
          </h4>
          <p v-if="plan.note" class="text-sm text-gray-500 dark:text-slate-400 mt-1 line-clamp-2">{{ plan.note }}</p>
          <div v-if="plan.target_date" class="mt-2 flex items-center">
            <svg class="w-3.5 h-3.5 mr-1.5 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
            </svg>
            <span class="text-[10px] font-black text-pink-600 dark:text-pink-400 uppercase tracking-widest">
              {{ new Date(plan.target_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) }}
            </span>
          </div>
        </div>

        <!-- Delete -->
        <button @click="store.deletePlan(plan.id)" class="p-2 text-gray-300 dark:text-slate-600 hover:text-rose-500 dark:hover:text-rose-400 transition-colors opacity-0 group-hover:opacity-100">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
          </svg>
        </button>
      </div>

      <!-- Empty State -->
      <div v-if="store.plans.length === 0" class="flex flex-col items-center justify-center py-20 bg-white dark:bg-slate-900 rounded-[2.5rem] border border-dashed border-pink-200 dark:border-pink-500/20">
        <div class="w-24 h-24 rounded-[2rem] bg-pink-50 dark:bg-pink-500/10 flex items-center justify-center mb-6 text-5xl">💍</div>
        <h3 class="text-2xl font-black text-gray-900 dark:text-white mb-2">Start Planning!</h3>
        <p class="text-gray-500 dark:text-slate-400 text-center max-w-sm">Add your marriage milestones here — from the engagement to the honeymoon. Every journey starts with a plan.</p>
      </div>
    </div>

    <!-- Add Modal -->
    <div v-if="showModal" class="fixed inset-0 bg-slate-950/60 dark:bg-black/80 backdrop-blur-md flex justify-center items-center z-50 p-4">
      <div class="bg-white dark:bg-slate-900 p-8 rounded-[3rem] shadow-2xl w-full max-w-md border border-white/10 relative">
        <div class="absolute -top-12 left-1/2 -translate-x-1/2 w-24 h-24 bg-gradient-to-br from-rose-500 to-pink-600 rounded-[2rem] flex items-center justify-center shadow-2xl border-4 border-white dark:border-slate-900 rotate-6 text-4xl">
          💍
        </div>
        <h3 class="text-3xl font-black text-center text-gray-900 dark:text-white mt-10 mb-6 tracking-tight">Add Milestone</h3>
        <form @submit.prevent="submitPlan" class="space-y-5">
          <div>
            <label class="block text-[10px] font-black uppercase tracking-widest text-gray-500 dark:text-slate-400 mb-1.5 ml-1">Title *</label>
            <input v-model="form.title" required class="block w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-white/5 rounded-xl p-4 focus:ring-2 focus:ring-pink-500 text-gray-900 dark:text-white transition-all" placeholder="e.g., Book the venue"/>
          </div>
          <div>
            <label class="block text-[10px] font-black uppercase tracking-widest text-gray-500 dark:text-slate-400 mb-1.5 ml-1">Note</label>
            <textarea v-model="form.note" rows="3" class="block w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-white/5 rounded-xl p-4 focus:ring-2 focus:ring-pink-500 text-gray-900 dark:text-white transition-all resize-none" placeholder="Optional details..."></textarea>
          </div>
          <div>
            <label class="block text-[10px] font-black uppercase tracking-widest text-gray-500 dark:text-slate-400 mb-1.5 ml-1">Target Date</label>
            <input v-model="form.target_date" type="date" class="block w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-white/5 rounded-xl p-4 focus:ring-2 focus:ring-pink-500 text-gray-900 dark:text-white transition-all cursor-pointer"/>
          </div>
          <div class="flex gap-4 pt-4 border-t border-gray-100 dark:border-white/5">
            <button type="button" @click="showModal = false" class="flex-1 py-4 bg-gray-100 dark:bg-slate-800 rounded-2xl text-xs font-black uppercase tracking-widest text-gray-600 dark:text-slate-400">Cancel</button>
            <button type="submit" :disabled="submitting" class="flex-1 py-4 bg-gradient-to-r from-rose-500 to-pink-600 rounded-2xl text-xs font-black uppercase tracking-widest text-white hover:drop-shadow-xl hover:scale-[1.02] transition-all disabled:opacity-50 flex items-center justify-center">
              <span v-if="submitting" class="mr-2 h-3 w-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
              {{ submitting ? 'Saving...' : 'Add Milestone' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useMarriagePlanStore } from '../stores/marriagePlanStore'
import { useNotificationStore } from '../stores/notification'

const store = useMarriagePlanStore()
const notificationStore = useNotificationStore()

const showModal = ref(false)
const submitting = ref(false)
const form = ref({ title: '', note: '', target_date: '' })

onMounted(() => store.fetchPlans())

async function submitPlan() {
  submitting.value = true
  try {
    await store.createPlan(form.value)
    notificationStore.success('Milestone added! 💍')
    showModal.value = false
    form.value = { title: '', note: '', target_date: '' }
  } catch (e) { console.error(e) } finally { submitting.value = false }
}
</script>
