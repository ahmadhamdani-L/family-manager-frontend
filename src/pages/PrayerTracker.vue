<template>
  <div class="h-full flex flex-col pt-2 pb-6">
    <!-- Header -->
    <div class="flex justify-between items-end mb-8">
      <div>
        <h2 class="text-4xl font-black text-gray-900 dark:text-white tracking-tight">🕌 Prayer Tracker</h2>
        <p class="text-gray-600 dark:text-slate-300 mt-1 text-lg">{{ today }} · {{ completedCount }}/5 prayers completed</p>
      </div>
      <!-- Member and Date picker -->
      <div class="flex items-center space-x-4">
        <select v-if="islamMembers.length > 1" v-model="selectedMember" @change="fetchData" class="bg-white dark:bg-slate-900 border border-gray-200 dark:border-white/5 rounded-xl px-4 py-2.5 text-sm text-gray-800 dark:text-white shadow-sm focus:ring-2 focus:ring-emerald-500 appearance-none font-bold">
          <option v-for="m in islamMembers" :key="m.id" :value="m.id">{{ m.name }}</option>
        </select>
        <input v-model="selectedDate" type="date" @change="fetchData"
          class="bg-white dark:bg-slate-900 border border-gray-200 dark:border-white/5 rounded-xl px-4 py-2.5 text-sm text-gray-800 dark:text-white shadow-sm focus:ring-2 focus:ring-emerald-500"/>
      </div>
    </div>

    <!-- Progress ring + prayers -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">

      <!-- Progress Card -->
      <div class="bg-gradient-to-br from-emerald-700 via-teal-700 to-emerald-900 rounded-[2.5rem] p-8 flex flex-col items-center justify-center text-white shadow-2xl relative overflow-hidden">
        <div class="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]"></div>
        <!-- SVG Progress Ring -->
        <svg class="w-40 h-40 -rotate-90 mb-6 relative z-10" viewBox="0 0 36 36">
          <circle cx="18" cy="18" r="14" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="3"/>
          <circle cx="18" cy="18" r="14" fill="none" stroke="white" stroke-width="3" stroke-linecap="round"
            :stroke-dasharray="`${(completedCount / 5) * 87.96} 87.96`" class="transition-all duration-700"/>
        </svg>
        <div class="absolute flex flex-col items-center justify-center" style="top: 50%; left: 50%; transform: translate(-50%, -60%)">
          <span class="text-5xl font-black">{{ completedCount }}</span>
          <span class="text-sm font-bold opacity-70">of 5</span>
        </div>
        <p class="text-xl font-black relative z-10 tracking-tight">Daily Progress</p>
        <p class="text-emerald-200 text-sm mt-1 relative z-10">{{ completionMessage }}</p>
      </div>

      <!-- Prayer Checklist -->
      <div class="lg:col-span-2 bg-white dark:bg-slate-900 rounded-[2.5rem] border border-gray-100 dark:border-white/5 shadow-sm p-8 flex flex-col gap-4">
        <div v-for="prayer in prayerStore.todayStatus" :key="prayer.name"
          @click="toggle(prayer.name, !prayer.done)"
          class="flex items-center p-5 rounded-2xl cursor-pointer transition-all border group"
          :class="prayer.done ? 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/20' : 'bg-gray-50 dark:bg-slate-800 border-gray-100 dark:border-white/5 hover:border-emerald-300 dark:hover:border-emerald-500/30'">
          <!-- Checkbox -->
          <div class="w-8 h-8 rounded-xl border-2 flex items-center justify-center mr-5 flex-shrink-0 transition-all"
            :class="prayer.done ? 'bg-emerald-500 border-emerald-500 shadow-lg shadow-emerald-500/30' : 'border-gray-300 dark:border-slate-600 group-hover:border-emerald-400'">
            <svg v-if="prayer.done" class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
            </svg>
          </div>

          <!-- Prayer Info -->
          <div class="flex-1">
            <h4 class="font-black text-lg" :class="prayer.done ? 'text-emerald-700 dark:text-emerald-300' : 'text-gray-800 dark:text-white'">
              {{ prayer.name }}
            </h4>
            <p class="text-xs font-bold uppercase tracking-widest" :class="prayer.done ? 'text-emerald-500' : 'text-gray-400 dark:text-slate-500'">
              {{ prayerTimes[prayer.name] }}
            </p>
          </div>

          <!-- Status Pill -->
          <span :class="prayer.done ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400' : 'bg-gray-100 dark:bg-slate-700 text-gray-400 dark:text-slate-500'"
            class="text-[9px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full">
            {{ prayer.done ? 'Done ✓' : 'Pending' }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { usePrayerStore } from '../stores/prayerStore'
import { useAuthStore } from '../stores/auth'
import { useMemberStore } from '../stores/memberStore'

const prayerStore = usePrayerStore()
const authStore = useAuthStore()
const memberStore = useMemberStore()

const selectedDate = ref(new Date().toISOString().split('T')[0])
const selectedMember = ref(authStore.user?.id || '')
const today = new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })

const islamMembers = computed(() => {
  return memberStore.members.filter(m => m.religion?.toLowerCase() === 'islam')
})

const prayerTimes: Record<string, string> = {
  Fajr: 'Before Sunrise · ~04:30 – 06:00',
  Dhuhr: 'Midday · ~12:00 – 15:00',
  Asr: 'Afternoon · ~15:30 – 17:30',
  Maghrib: 'After Sunset · ~18:00 – 19:00',
  Isha: 'Night · ~19:00 – 23:59',
}

const completedCount = computed(() => prayerStore.completedCount)
const completionMessage = computed(() => {
  const n = completedCount.value
  if (n === 5) return 'All prayers complete! 🌟 MashaAllah!'
  if (n >= 3) return 'Keep going, almost there!'
  if (n >= 1) return 'Good start, keep it up!'
  return 'Start your day with prayer'
})

async function toggle(name: string, isDone: boolean) {
  await prayerStore.togglePrayer(name, isDone, selectedDate.value, selectedMember.value)
}

function fetchData() {
  prayerStore.fetchLogs(selectedDate.value, selectedMember.value)
}

onMounted(async () => {
  if (memberStore.members.length === 0) {
    await memberStore.fetchMembers()
  }
  // Ensure selected member is still valid
  if (!selectedMember.value && authStore.user?.id) {
    selectedMember.value = authStore.user.id
  }
  fetchData()
})
</script>
