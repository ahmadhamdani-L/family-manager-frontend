<template>
  <div class="h-full flex flex-col pt-2">
    <div class="flex justify-between items-end mb-6">
      <div>
        <h2 class="text-4xl font-black text-gray-900 dark:text-white tracking-tight">{{ t('chores.title') }}</h2>
        <p class="text-gray-600 dark:text-slate-300 mt-1 text-lg">{{ t('chores.subtitle') }}</p>
      </div>
      <button v-if="authStore.isAdmin || authStore.isEditor" @click="showAddModal = true" class="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-2xl hover:from-blue-500 hover:to-indigo-500 shadow-xl shadow-blue-500/20 text-sm font-bold transition-all transform hover:-translate-y-1 active:scale-95">
        + {{ t('chores.newChore') }}
      </button>
    </div>

    <!-- Member Progress Panel -->
    <div v-if="memberStore.members.length > 0" class="mb-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
      <div v-for="member in memberStore.members" :key="member.id"
        class="bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-white/5 p-4 flex items-center gap-3 shadow-sm hover:shadow-lg transition-all group">
        <!-- Avatar -->
        <div class="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-black text-white flex-shrink-0 shadow-md"
          :class="memberColor(member.family_position)">
          {{ member.name?.charAt(0)?.toUpperCase() }}
        </div>
        <!-- Info -->
        <div class="flex-1 min-w-0">
          <p class="text-sm font-bold text-gray-900 dark:text-white truncate">{{ member.name }}</p>
          <div class="flex items-center gap-1.5 mt-0.5">
            <span class="text-[9px] font-black uppercase tracking-widest" :class="memberPending(member.id) > 0 ? 'text-amber-500' : 'text-emerald-500'">
              {{ memberPending(member.id) > 0 ? `${memberPending(member.id)} pending` : '✓ All done' }}
            </span>
          </div>
        </div>
        <!-- Progress Ring -->
        <div class="relative w-9 h-9 flex-shrink-0">
          <svg class="w-9 h-9 -rotate-90" viewBox="0 0 36 36">
            <circle cx="18" cy="18" r="14" fill="none" stroke="currentColor" stroke-width="3" class="text-gray-100 dark:text-slate-800"/>
            <circle cx="18" cy="18" r="14" fill="none" :stroke="memberPending(member.id) === 0 ? '#10b981' : '#f59e0b'" stroke-width="3" stroke-linecap="round"
              :stroke-dasharray="`${memberProgressPercent(member.id) * 87.96} 87.96`" class="transition-all duration-700"/>
          </svg>
          <span class="absolute inset-0 flex items-center justify-center text-[9px] font-black text-gray-600 dark:text-slate-300">{{ memberDone(member.id) }}</span>
        </div>
      </div>
    </div>
    

    <!-- Board Columns -->
    <div class="flex-1 flex gap-8 overflow-x-auto pb-6 scrollbar-hide">
      
      <!-- TODO Column -->
      <div class="w-[22rem] min-w-[22rem] bg-gray-100/40 dark:bg-slate-900/40 backdrop-blur-md rounded-[2.5rem] p-6 flex flex-col border border-gray-200/50 dark:border-white/5 shadow-inner">
        <div class="flex items-center justify-between mb-6 pb-4 border-b border-gray-200/50 dark:border-white/5">
          <h3 class="font-black text-gray-800 dark:text-slate-200 flex items-center uppercase tracking-widest text-xs">
            <span class="w-2.5 h-2.5 rounded-full bg-gray-400 mr-3"></span> {{ t('chores.todo') }}
          </h3>
          <span class="bg-white dark:bg-slate-800 text-gray-600 dark:text-slate-400 px-3 py-1 rounded-full text-xs font-black shadow-sm">{{ todoChores.length }}</span>
        </div>
        <div class="flex-1 overflow-y-auto space-y-5 pr-1 custom-scrollbar">
          <div v-for="chore in todoChores" :key="chore.id" class="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-white/5 hover:shadow-xl hover:border-indigo-500/30 transition-all group relative overflow-hidden">
            <div class="absolute top-0 left-0 w-1.5 h-full bg-gray-300 dark:bg-slate-700"></div>
            <div class="flex items-start justify-between">
              <h4 class="font-bold text-gray-800 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{{ chore.title }}</h4>
              <span v-if="getAssignedName(chore.assigned_to)" class="text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 ml-2 flex-shrink-0">
                {{ getAssignedName(chore.assigned_to) }}
              </span>
            </div>
            <p class="text-sm text-gray-600 dark:text-slate-300 mt-2 mb-4 line-clamp-2 leading-relaxed">{{ chore.description || t('chores.noDescription') }}</p>
            <div class="flex justify-between items-center pt-4 border-t border-gray-50 dark:border-white/5 mt-auto">
              <span class="text-[10px] text-gray-500 dark:text-slate-400 font-bold uppercase tracking-wider flex items-center">
                <svg class="w-3.5 h-3.5 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                {{ chore.due_date ? new Date(chore.due_date).toLocaleDateString() : t('chores.noDate') }}
              </span>
              <div class="flex space-x-2">
                <button v-if="authStore.isAdmin || authStore.isEditor" @click="deleteChore(chore.id)" class="p-2 text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors rounded-xl hover:bg-red-50 dark:hover:bg-red-500/10">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                </button>
                <button v-if="chore.assigned_to === authStore.user?.id" @click="updateStatus(chore.id, 'progress')" class="bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-500 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all shadow-sm">
                  {{ t('chores.btnStart') }}
                </button>
              </div>
            </div>
          </div>
          <div v-if="todoChores.length === 0" class="flex flex-col items-center justify-center py-12 opacity-30 grayscale">
            <svg class="w-16 h-16 text-gray-400 dark:text-slate-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path></svg>
            <span class="text-sm font-bold text-gray-500 dark:text-slate-500 uppercase tracking-widest">{{ t('chores.emptyTodo') }}</span>
          </div>
        </div>
      </div>

      <!-- IN PROGRESS Column -->
      <div class="w-[22rem] min-w-[22rem] bg-indigo-50/40 dark:bg-indigo-950/20 backdrop-blur-md rounded-[2.5rem] p-6 flex flex-col border border-indigo-100/50 dark:border-indigo-500/10 shadow-inner">
        <div class="flex items-center justify-between mb-6 pb-4 border-b border-indigo-200/50 dark:border-indigo-500/10">
          <h3 class="font-black text-indigo-900 dark:text-indigo-300 flex items-center uppercase tracking-widest text-xs">
             <span class="w-2.5 h-2.5 rounded-full bg-indigo-500 mr-3 animate-pulse shadow-[0_0_8px_rgba(99,102,241,0.5)]"></span> {{ t('chores.inProgress') }}
          </h3>
          <span class="bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full text-xs font-black shadow-sm">{{ progressChores.length }}</span>
        </div>
        <div class="flex-1 overflow-y-auto space-y-5 pr-1 custom-scrollbar">
          <div v-for="chore in progressChores" :key="chore.id" class="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-md border border-indigo-100 dark:border-indigo-500/20 hover:shadow-xl hover:border-indigo-400 transition-all relative overflow-hidden group">
             <div class="absolute top-0 left-0 w-1.5 h-full bg-indigo-500"></div>
            <div class="flex items-start justify-between">
              <h4 class="font-bold text-gray-900 dark:text-white">{{ chore.title }}</h4>
              <span v-if="getAssignedName(chore.assigned_to)" class="text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded-full bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 ml-2 flex-shrink-0">
                {{ getAssignedName(chore.assigned_to) }}
              </span>
            </div>
            <div class="flex justify-between items-center mt-6 pt-4 border-t border-gray-50 dark:border-white/5">
              <button @click="updateStatus(chore.id, 'todo')" class="text-xs text-gray-400 dark:text-slate-500 hover:text-gray-800 dark:hover:text-white font-bold uppercase tracking-widest transition-colors flex items-center">
                <svg class="w-3.5 h-3.5 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                {{ t('chores.btnUndo') }}
              </button>
              <button @click="updateStatus(chore.id, 'done')" class="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider shadow-lg shadow-emerald-500/20 hover:scale-105 active:scale-95 transition-all flex items-center">
                 <svg class="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg>
                 {{ t('chores.btnComplete') }}
              </button>
            </div>
          </div>
          <div v-if="progressChores.length === 0" class="flex flex-col items-center justify-center py-12 opacity-30">
            <span class="text-sm font-bold text-indigo-400 dark:text-indigo-500 uppercase tracking-widest text-center">{{ t('chores.emptyProgress') }}</span>
          </div>
        </div>
      </div>

      <!-- DONE Column -->
      <div class="w-[22rem] min-w-[22rem] bg-emerald-50/40 dark:bg-emerald-950/10 backdrop-blur-md rounded-[2.5rem] p-6 flex flex-col border border-emerald-100/50 dark:border-emerald-500/10 shadow-inner">
        <div class="flex items-center justify-between mb-6 pb-4 border-b border-emerald-200/50 dark:border-emerald-500/10">
          <h3 class="font-black text-emerald-900 dark:text-emerald-300 flex items-center uppercase tracking-widest text-xs">
             <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 mr-3"></span> {{ t('chores.done') }}
          </h3>
          <span class="bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 px-3 py-1 rounded-full text-xs font-black shadow-sm">{{ doneChores.length }}</span>
        </div>
        <div class="flex-1 overflow-y-auto space-y-5 pr-1 custom-scrollbar">
          <div v-for="chore in doneChores" :key="chore.id" class="bg-white/60 dark:bg-slate-800/40 p-5 rounded-2xl shadow-sm border border-emerald-100/50 dark:border-emerald-500/10 opacity-70 hover:opacity-100 transition-all relative overflow-hidden group">
            <div class="absolute top-0 left-0 w-1.5 h-full bg-emerald-400/50"></div>
            <div class="flex items-start justify-between">
              <h4 class="font-bold text-gray-700 dark:text-slate-300 line-through decoration-2 decoration-gray-400/30">{{ chore.title }}</h4>
              <span v-if="getAssignedName(chore.assigned_to)" class="text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 ml-2 flex-shrink-0">
                {{ getAssignedName(chore.assigned_to) }}
              </span>
            </div>
            <div class="flex justify-between items-center mt-4 pt-3 border-t border-emerald-50/50 dark:border-white/5">
              <span class="text-[10px] text-emerald-700 dark:text-emerald-300 font-black uppercase tracking-tighter flex items-center">
                <div class="w-4 h-4 rounded-full bg-emerald-100 dark:bg-emerald-500/20 flex items-center justify-center mr-1.5">
                  <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path></svg>
                </div>
                {{ t('chores.completedText') }}
              </span>
              <button @click="updateStatus(chore.id, 'todo')" class="p-2 text-gray-400 dark:text-slate-600 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all transform hover:rotate-180 duration-500" :title="t('chores.btnUndo')">
                 <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
              </button>
            </div>
          </div>
           <div v-if="doneChores.length === 0" class="flex flex-col items-center justify-center py-12 opacity-30">
            <span class="text-sm font-bold text-emerald-600 dark:text-emerald-500 uppercase tracking-widest text-center">{{ t('chores.emptyDone') }}</span>
          </div>
        </div>
      </div>

    </div>

    <!-- Add Modal -->
    <div v-if="showAddModal" class="fixed inset-0 bg-slate-950/60 dark:bg-black/80 backdrop-blur-md overflow-y-auto h-full w-full flex justify-center items-center z-50 p-4">
      <div class="bg-white dark:bg-slate-900 p-8 rounded-[3rem] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] w-full max-w-md relative transform transition-all border border-white/10">
        <div class="absolute -top-12 left-1/2 transform -translate-x-1/2 w-24 h-24 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-[2rem] flex items-center justify-center shadow-2xl border-4 border-white dark:border-slate-900 rotate-6">
           <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path></svg>
        </div>
        <h3 class="text-3xl font-black text-center text-gray-900 dark:text-white mt-10 mb-8 tracking-tight">{{ t('chores.modalTitle') }}</h3>
        <form @submit.prevent="submitChore" class="space-y-6">
          <div>
            <label class="block text-[10px] font-black uppercase tracking-widest text-gray-600 dark:text-slate-300 mb-2 ml-1">{{ t('chores.labelTitle') }}</label>
            <input v-model="newChore.title" type="text" required class="block w-full bg-gray-50 dark:bg-slate-800 border border-transparent focus:bg-white dark:focus:bg-slate-950 border-gray-200 dark:border-white/5 rounded-2xl shadow-sm p-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900 dark:text-white transition-all">
          </div>
          <div>
            <label class="block text-[10px] font-black uppercase tracking-widest text-gray-600 dark:text-slate-300 mb-2 ml-1">{{ t('chores.labelDescription') }}</label>
            <textarea v-model="newChore.description" rows="3" class="block w-full bg-gray-50 dark:bg-slate-800 border border-transparent focus:bg-white dark:focus:bg-slate-950 border-gray-200 dark:border-white/5 rounded-2xl shadow-sm p-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900 dark:text-white transition-all"></textarea>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-[10px] font-black uppercase tracking-widest text-gray-600 dark:text-slate-300 mb-2 ml-1">{{ t('chores.labelDueDate') }}</label>
              <input v-model="newChore.due_date" type="date" class="block w-full bg-gray-50 dark:bg-slate-800 border border-transparent focus:bg-white dark:focus:bg-slate-950 border-gray-200 dark:border-white/5 rounded-2xl shadow-sm p-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900 dark:text-white transition-all">
            </div>
            <div>
              <label class="block text-[10px] font-black uppercase tracking-widest text-gray-600 dark:text-slate-300 mb-2 ml-1">Assign To</label>
              <select v-model="newChore.assigned_to" class="block w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-white/5 rounded-2xl shadow-sm p-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900 dark:text-white transition-all">
                <option value="">No one (unassigned)</option>
                <option v-for="m in memberStore.members" :key="m.id" :value="m.id">
                  {{ m.name }} {{ m.family_position ? `(${m.family_position})` : '' }}
                </option>
              </select>
            </div>
          </div>
          <div class="flex gap-4 mt-10 pt-6 border-t border-gray-100 dark:border-white/5">
            <button type="button" @click="showAddModal = false" class="flex-1 py-4 bg-gray-100 dark:bg-slate-800 rounded-2xl text-xs font-black uppercase tracking-widest text-gray-600 dark:text-slate-400 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors">
              {{ t('chores.btnCancel') }}
            </button>
            <button type="submit" :disabled="submitting" class="flex-1 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl text-xs font-black uppercase tracking-widest text-white hover:drop-shadow-xl hover:scale-[1.02] transition-all disabled:opacity-50 disabled:grayscale flex items-center justify-center">
              <span v-if="submitting" class="mr-2 h-3 w-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
              {{ submitting ? t('chores.btnCreating') || 'Creating...' : t('chores.btnCreate') }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useChoreStore } from '../stores/choreStore'
import { useMemberStore } from '../stores/memberStore'
import { useNotificationStore } from '../stores/notification'
import { useI18n } from 'vue-i18n'

const authStore = useAuthStore()
const choreStore = useChoreStore()
const memberStore = useMemberStore()
const notificationStore = useNotificationStore()
const { t } = useI18n()

const showAddModal = ref(false)
const submitting = ref(false)
const newChore = ref({ title: '', description: '', due_date: '', assigned_to: '' })

// Computed properties for Kanban board
const todoChores = computed(() => choreStore.chores.filter(c => c.status === 'todo'))
const progressChores = computed(() => choreStore.chores.filter(c => c.status === 'progress'))
const doneChores = computed(() => choreStore.chores.filter(c => c.status === 'done'))

onMounted(() => {
  choreStore.fetchChores()
  memberStore.fetchMembers()
})

// Member helpers
const memberColor = (pos: string) => ({
  'Father':  'bg-gradient-to-br from-blue-600 to-indigo-700',
  'Mother':  'bg-gradient-to-br from-pink-500 to-rose-600',
  'Son':     'bg-gradient-to-br from-teal-500 to-emerald-600',
  'Daughter':'bg-gradient-to-br from-purple-500 to-pink-600',
}[pos] ?? 'bg-gradient-to-br from-slate-500 to-slate-700')

function getAssignedName(id: string | null) {
  if (!id) return null
  const m = memberStore.members.find(m => m.id === id)
  return m?.name ?? null
}

function memberChores(memberId: string) {
  return choreStore.chores.filter(c => c.assigned_to === memberId)
}
function memberPending(memberId: string) {
  return memberChores(memberId).filter(c => c.status !== 'done').length
}
function memberDone(memberId: string) {
  return memberChores(memberId).filter(c => c.status === 'done').length
}
function memberProgressPercent(memberId: string) {
  const total = memberChores(memberId).length
  if (total === 0) return 1 // fully done if none
  return memberDone(memberId) / total
}

const updateStatus = async (id: string, status: string) => {
  try {
    await choreStore.updateStatus(id, status)
    notificationStore.success(t('chores.statusUpdated') || 'Status updated!')
  } catch (e) {
    console.error(e)
  }
}

const deleteChore = async (id: string) => {
  if (confirm(t('chores.deleteConfirm'))) {
    try {
      await choreStore.removeChore(id)
      notificationStore.success(t('chores.choreDeleted') || 'Chore deleted!')
    } catch (e) {
      console.error(e)
    }
  }
}

const submitChore = async () => {
  try {
    submitting.value = true
    const data: any = { 
      title: newChore.value.title, 
      description: newChore.value.description 
    }
    if (newChore.value.due_date) {
      data.due_date = new Date(newChore.value.due_date).toISOString()
    }
    if (newChore.value.assigned_to) {
      data.assigned_to = newChore.value.assigned_to
    }
    await choreStore.addChore(data)
    const assignedName = newChore.value.assigned_to ? getAssignedName(newChore.value.assigned_to) : null
    notificationStore.success(
      assignedName
        ? `Chore assigned to ${assignedName}!`
        : t('chores.choreAdded') || 'Chore added successfully!'
    )
    showAddModal.value = false
    newChore.value = { title: '', description: '', due_date: '', assigned_to: '' }
  } catch (e) {
    console.error(e)
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.scrollbar-hide::-webkit-scrollbar {
    display: none;
}
.scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
}

.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.05);
  border-radius: 10px;
}

.dark .custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.05);
}
</style>
