<template>
  <div class="h-full flex flex-col pt-2 pb-6">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:justify-between md:items-end mb-8 gap-4">
      <div>
        <h2 class="text-4xl font-black text-gray-900 dark:text-white tracking-tight">{{ t('family.title') || 'Family Members' }}</h2>
        <p class="text-gray-600 dark:text-slate-300 mt-1 text-lg">{{ t('family.subtitle') || 'Manage your family household' }}</p>
      </div>
      <button v-if="authStore.isAdmin" @click="showInviteModal = true"
        class="bg-gradient-to-r from-violet-600 to-purple-600 text-white px-6 py-3 rounded-2xl hover:from-violet-500 hover:to-purple-500 shadow-xl shadow-violet-500/20 text-sm font-bold transition-all transform hover:-translate-y-1 active:scale-95 flex items-center group">
        <svg class="w-5 h-5 mr-2 group-hover:rotate-90 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4"/>
        </svg>
        {{ t('family.btnInvite') || 'Invite Member' }}
      </button>
    </div>

    <!-- Members Grid -->
    <div v-if="memberStore.loading" class="flex items-center justify-center py-24">
      <div class="w-8 h-8 border-4 border-violet-500/30 border-t-violet-500 rounded-full animate-spin"></div>
    </div>

    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      <div v-for="member in memberStore.members" :key="member.id"
        class="bg-white dark:bg-slate-900 rounded-[2rem] border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-2xl transition-all duration-500 group relative overflow-hidden p-6">
        <!-- Role Badge -->
        <div class="absolute top-4 right-4">
          <span :class="roleColor(member.role)" class="text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full">
            {{ member.role }}
          </span>
        </div>

        <!-- Avatar -->
        <div class="w-16 h-16 rounded-[1.5rem] flex items-center justify-center text-2xl font-black text-white shadow-lg mb-4"
          :class="avatarGradient(member.family_position)">
          {{ member.name?.charAt(0)?.toUpperCase() ?? '?' }}
        </div>

        <!-- Info -->
        <h3 class="text-xl font-black text-gray-900 dark:text-white mb-1 truncate pr-12">{{ member.name }}</h3>
        <p class="text-sm text-gray-500 dark:text-slate-400 truncate mb-3">{{ member.email }}</p>

        <!-- Tags Row -->
        <div class="flex flex-wrap gap-2 mb-4">
          <span v-if="member.family_position" class="bg-violet-50 dark:bg-violet-500/10 text-violet-700 dark:text-violet-300 text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider">
            {{ member.family_position }}
          </span>
          <span v-if="member.religion" class="bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider">
            {{ member.religion }}
          </span>
          <span v-if="member.marital_status" class="bg-pink-50 dark:bg-pink-500/10 text-pink-700 dark:text-pink-300 text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider">
            {{ member.marital_status }}
          </span>
        </div>

        <!-- Actions -->
        <div v-if="authStore.isAdmin" class="flex gap-2 pt-3 border-t border-gray-100 dark:border-white/5">
          <button @click="openEdit(member)" class="flex-1 py-2 text-[10px] font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 rounded-xl hover:bg-indigo-100 dark:hover:bg-indigo-500/20 transition-all">
            Edit
          </button>
          <button @click="removeMember(member.id)" class="py-2 px-3 text-[10px] font-black uppercase tracking-widest text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 rounded-xl hover:bg-rose-100 dark:hover:bg-rose-500/20 transition-all">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
          </button>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="memberStore.members.length === 0" class="col-span-full flex flex-col items-center justify-center py-20 opacity-30">
        <svg class="w-24 h-24 mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>
        </svg>
        <p class="font-black uppercase tracking-widest text-gray-600 dark:text-slate-400">No family members yet</p>
      </div>
    </div>

    <!-- Invite Modal -->
    <div v-if="showInviteModal" class="fixed inset-0 bg-slate-950/60 dark:bg-black/80 backdrop-blur-md flex justify-center items-center z-50 p-4">
      <div class="bg-white dark:bg-slate-900 p-8 rounded-[3rem] shadow-2xl w-full max-w-md border border-white/10 relative">
        <div class="absolute -top-12 left-1/2 -translate-x-1/2 w-24 h-24 bg-gradient-to-br from-violet-600 to-purple-700 rounded-[2rem] flex items-center justify-center shadow-2xl border-4 border-white dark:border-slate-900 rotate-6">
          <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"/></svg>
        </div>
        <h3 class="text-3xl font-black text-center text-gray-900 dark:text-white mt-10 mb-6 tracking-tight">Invite Member</h3>
        <form @submit.prevent="submitInvite" class="space-y-5">
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-[10px] font-black uppercase tracking-widest text-gray-500 dark:text-slate-400 mb-1.5 ml-1">Name</label>
              <input v-model="inviteForm.name" required class="input-field" placeholder="Full Name"/>
            </div>
            <div>
              <label class="block text-[10px] font-black uppercase tracking-widest text-gray-500 dark:text-slate-400 mb-1.5 ml-1">Email</label>
              <input v-model="inviteForm.email" type="email" required class="input-field" placeholder="email@example.com"/>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-[10px] font-black uppercase tracking-widest text-gray-500 dark:text-slate-400 mb-1.5 ml-1">Password</label>
              <input v-model="inviteForm.password" type="password" required minlength="6" class="input-field" placeholder="••••••••"/>
            </div>
            <div>
              <label class="block text-[10px] font-black uppercase tracking-widest text-gray-500 dark:text-slate-400 mb-1.5 ml-1">Role</label>
              <select v-model="inviteForm.role" class="input-field">
                <option value="editor">Editor (Parent)</option>
                <option value="viewer">Viewer (Child)</option>
              </select>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-[10px] font-black uppercase tracking-widest text-gray-500 dark:text-slate-400 mb-1.5 ml-1">Position</label>
              <select v-model="inviteForm.family_position" class="input-field">
                <option value="">Select...</option>
                <option value="Father">Father</option>
                <option value="Mother">Mother</option>
                <option value="Son">Son</option>
                <option value="Daughter">Daughter</option>
                <option value="Grandfather">Grandfather</option>
                <option value="Grandmother">Grandmother</option>
              </select>
            </div>
            <div>
              <label class="block text-[10px] font-black uppercase tracking-widest text-gray-500 dark:text-slate-400 mb-1.5 ml-1">Religion</label>
              <select v-model="inviteForm.religion" class="input-field">
                <option value="">None</option>
                <option value="Islam">Islam</option>
                <option value="Christianity">Christianity</option>
                <option value="Catholic">Catholic</option>
                <option value="Hindu">Hindu</option>
                <option value="Buddhist">Buddhist</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
          <div>
            <label class="block text-[10px] font-black uppercase tracking-widest text-gray-500 dark:text-slate-400 mb-1.5 ml-1">Marital Status</label>
            <div class="grid grid-cols-3 gap-2">
              <label v-for="s in ['Married','Single','Widowed']" :key="s" class="cursor-pointer">
                <input type="radio" v-model="inviteForm.marital_status" :value="s" class="peer sr-only">
                <div class="py-3 px-2 rounded-xl border-2 text-center font-black uppercase tracking-widest text-[9px] transition-all peer-checked:border-violet-500 peer-checked:bg-violet-50 dark:peer-checked:bg-violet-500/20 peer-checked:text-violet-700 dark:peer-checked:text-violet-300 border-gray-100 dark:border-white/5 text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-800">
                  {{ s }}
                </div>
              </label>
            </div>
          </div>
          <div class="flex gap-4 mt-6 pt-6 border-t border-gray-100 dark:border-white/5">
            <button type="button" @click="showInviteModal = false" class="flex-1 py-4 bg-gray-100 dark:bg-slate-800 rounded-2xl text-xs font-black uppercase tracking-widest text-gray-600 dark:text-slate-400 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors">Cancel</button>
            <button type="submit" :disabled="submitting" class="flex-1 py-4 bg-gradient-to-r from-violet-600 to-purple-600 rounded-2xl text-xs font-black uppercase tracking-widest text-white hover:drop-shadow-xl hover:scale-[1.02] transition-all disabled:opacity-50 flex items-center justify-center">
              <span v-if="submitting" class="mr-2 h-3 w-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
              {{ submitting ? 'Inviting...' : 'Send Invite' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Edit Modal -->
    <div v-if="editMember" class="fixed inset-0 bg-slate-950/60 dark:bg-black/80 backdrop-blur-md flex justify-center items-center z-50 p-4">
      <div class="bg-white dark:bg-slate-900 p-8 rounded-[3rem] shadow-2xl w-full max-w-sm border border-white/10">
        <h3 class="text-2xl font-black text-gray-900 dark:text-white mb-6">Edit {{ editMember.name }}</h3>
        <form @submit.prevent="submitEdit" class="space-y-4">
          <div>
            <label class="block text-[10px] font-black uppercase tracking-widest text-gray-500 dark:text-slate-400 mb-1.5 ml-1">Name</label>
            <input v-model="editForm.name" class="input-field"/>
          </div>
          <div>
            <label class="block text-[10px] font-black uppercase tracking-widest text-gray-500 dark:text-slate-400 mb-1.5 ml-1">Position</label>
            <select v-model="editForm.family_position" class="input-field">
              <option value="Father">Father</option>
              <option value="Mother">Mother</option>
              <option value="Son">Son</option>
              <option value="Daughter">Daughter</option>
              <option value="Grandfather">Grandfather</option>
              <option value="Grandmother">Grandmother</option>
            </select>
          </div>
          <div>
            <label class="block text-[10px] font-black uppercase tracking-widest text-gray-500 dark:text-slate-400 mb-1.5 ml-1">Religion</label>
            <select v-model="editForm.religion" class="input-field">
              <option value="">None</option>
              <option value="Islam">Islam</option>
              <option value="Christianity">Christianity</option>
              <option value="Catholic">Catholic</option>
              <option value="Hindu">Hindu</option>
              <option value="Buddhist">Buddhist</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label class="block text-[10px] font-black uppercase tracking-widest text-gray-500 dark:text-slate-400 mb-1.5 ml-1">Marital Status</label>
            <select v-model="editForm.marital_status" class="input-field">
              <option value="Married">Married</option>
              <option value="Single">Single</option>
              <option value="Widowed">Widowed</option>
            </select>
          </div>
          <div class="flex gap-4 pt-4 border-t border-gray-100 dark:border-white/5">
            <button type="button" @click="editMember = null" class="flex-1 py-4 bg-gray-100 dark:bg-slate-800 rounded-2xl text-xs font-black uppercase tracking-widest text-gray-600 dark:text-slate-400">Cancel</button>
            <button type="submit" :disabled="submitting" class="flex-1 py-4 bg-violet-600 rounded-2xl text-xs font-black uppercase tracking-widest text-white hover:bg-violet-500 transition-all disabled:opacity-50 flex items-center justify-center">
              <span v-if="submitting" class="mr-2 h-3 w-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
              {{ submitting ? 'Saving...' : 'Save Changes' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useMemberStore, type Member } from '../stores/memberStore'
import { useNotificationStore } from '../stores/notification'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const authStore = useAuthStore()
const memberStore = useMemberStore()
const notificationStore = useNotificationStore()

const showInviteModal = ref(false)
const submitting = ref(false)
const editMember = ref<Member | null>(null)

const inviteForm = ref({ name: '', email: '', password: '', role: 'viewer', family_position: '', religion: '', marital_status: 'Single' })
const editForm = ref({ name: '', family_position: '', religion: '', marital_status: '' })

onMounted(() => memberStore.fetchMembers())

const roleColor = (role: string) => ({
  'admin': 'bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300',
  'editor': 'bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300',
  'viewer': 'bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-slate-300',
}[role] ?? 'bg-gray-100 text-gray-600')

const avatarGradient = (pos: string) => ({
  'Father':  'bg-gradient-to-br from-blue-600 to-indigo-700',
  'Mother':  'bg-gradient-to-br from-pink-500 to-rose-600',
  'Son':     'bg-gradient-to-br from-teal-500 to-emerald-600',
  'Daughter':'bg-gradient-to-br from-purple-500 to-pink-600',
}[pos] ?? 'bg-gradient-to-br from-slate-500 to-slate-700')

async function submitInvite() {
  submitting.value = true
  try {
    await memberStore.inviteMember(inviteForm.value)
    notificationStore.success(`${inviteForm.value.name} has joined the family!`)
    showInviteModal.value = false
    inviteForm.value = { name: '', email: '', password: '', role: 'viewer', family_position: '', religion: '', marital_status: 'Single' }
  } catch (e) {  console.error(e) } finally { submitting.value = false }
}

function openEdit(m: Member) {
  editMember.value = m
  editForm.value = { name: m.name, family_position: m.family_position, religion: m.religion, marital_status: m.marital_status }
}

async function submitEdit() {
  if (!editMember.value) return
  submitting.value = true
  try {
    await memberStore.updateMember(editMember.value.id, editForm.value)
    notificationStore.success('Member updated!')
    editMember.value = null
  } catch (e) { console.error(e) } finally { submitting.value = false }
}

async function removeMember(id: string) {
  if (!confirm('Remove this family member?')) return
  try {
    await memberStore.removeMember(id)
    notificationStore.success('Member removed.')
  } catch (e) { console.error(e) }
}
</script>

<style scoped>
.input-field {
  display: block;
  width: 100%;
  background: rgba(248,250,252,1);
  border: 1px solid rgba(229,231,235,1);
  border-radius: 0.75rem;
  box-shadow: 0 1px 2px rgba(0,0,0,0.05);
  padding: 0.75rem;
  font-size: 0.875rem;
  color: #111827;
  transition: all 0.15s;
}
:is(.dark) .input-field {
  background: rgb(30,41,59);
  border-color: rgba(255,255,255,0.05);
  color: white;
}
.input-field:focus {
  outline: none;
  box-shadow: 0 0 0 2px rgba(139,92,246,0.5);
  border-color: #8b5cf6;
}
</style>
