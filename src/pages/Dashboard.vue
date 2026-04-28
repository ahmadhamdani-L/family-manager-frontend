<template>
  <div class="space-y-8">
    <div class="space-y-1">
      <h2 class="text-4xl font-black text-gray-900 dark:text-white tracking-tight">{{ t('common.dashboard') }}</h2>
      <p class="text-gray-600 dark:text-slate-300 text-lg">
        {{ t('common.welcome', { name: authStore.user?.name }) }}
      </p>
    </div>
    
    <div class="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      
      <!-- Chores Card -->
      <router-link to="/chores" class="group block bg-white dark:bg-slate-900 rounded-[2rem] shadow-sm border border-gray-100 dark:border-white/5 overflow-hidden hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 transform hover:-translate-y-2">
        <div class="h-40 bg-gradient-to-br from-blue-600 to-cyan-400 p-8 flex items-end relative overflow-hidden">
          <div class="absolute -right-6 -top-6 opacity-20 transform rotate-12 transition-transform group-hover:scale-110 duration-700">
            <svg class="w-40 h-40 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"></path><path fill-rule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clip-rule="evenodd"></path></svg>
          </div>
          <h3 class="text-3xl font-black text-white relative z-10 drop-shadow-md">{{ t('common.chores') }}</h3>
        </div>
        <div class="p-8 flex justify-between items-center text-sm font-bold text-gray-600 dark:text-slate-300 group-hover:text-blue-500 transition-colors uppercase tracking-widest">
          <span>{{ t('common.manageChores') }}</span>
          <div class="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center transform group-hover:translate-x-2 transition-transform duration-300">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
          </div>
        </div>
      </router-link>

      <!-- Finances Card -->
      <router-link v-if="authStore.isAdmin || authStore.isEditor" to="/finances" class="group block bg-white dark:bg-slate-900 rounded-[2rem] shadow-sm border border-gray-100 dark:border-white/5 overflow-hidden hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-500 transform hover:-translate-y-2">
        <div class="h-40 bg-gradient-to-br from-emerald-600 to-teal-400 p-8 flex items-end relative overflow-hidden">
           <div class="absolute -right-6 -top-6 opacity-20 transform -rotate-12 transition-transform group-hover:scale-110 duration-700">
             <svg class="w-40 h-40 text-white" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"></path></svg>
          </div>
          <h3 class="text-3xl font-black text-white relative z-10 drop-shadow-md">{{ t('common.finances') }}</h3>
        </div>
        <div class="p-8 flex justify-between items-center text-sm font-bold text-gray-600 dark:text-slate-300 group-hover:text-emerald-500 transition-colors uppercase tracking-widest">
          <span>{{ t('common.trackBudgets') }}</span>
          <div class="w-10 h-10 rounded-full bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center transform group-hover:translate-x-2 transition-transform duration-300">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
          </div>
        </div>
      </router-link>

      <!-- Trips Card -->
      <router-link to="/trips" class="group block bg-white dark:bg-slate-900 rounded-[2rem] shadow-sm border border-gray-100 dark:border-white/5 overflow-hidden hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-500 transform hover:-translate-y-2">
        <div class="h-40 bg-gradient-to-br from-purple-600 to-pink-500 p-8 flex items-end relative overflow-hidden">
          <div class="absolute -right-6 -top-6 opacity-20 transform rotate-45 transition-transform group-hover:scale-110 duration-700">
            <svg class="w-40 h-40 text-white" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"></path></svg>
          </div>
          <h3 class="text-3xl font-black text-white relative z-10 drop-shadow-md">{{ t('common.trips') }}</h3>
        </div>
         <div class="p-8 flex justify-between items-center text-sm font-bold text-gray-600 dark:text-slate-300 group-hover:text-purple-500 transition-colors uppercase tracking-widest">
          <span>{{ t('common.planTrips') }}</span>
          <div class="w-10 h-10 rounded-full bg-purple-50 dark:bg-purple-500/10 flex items-center justify-center transform group-hover:translate-x-2 transition-transform duration-300">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
          </div>
        </div>
      </router-link>
      
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '../stores/auth'
import { useI18n } from 'vue-i18n'

const authStore = useAuthStore()
const { t } = useI18n()
</script>
