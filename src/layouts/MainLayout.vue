<template>
  <div class="flex h-screen bg-slate-50 dark:bg-slate-950 font-sans selection:bg-indigo-100 transition-colors duration-300 overflow-hidden">
    <!-- Sidebar (Desktop only) -->
    <div class="w-72 bg-gradient-to-b from-indigo-600 via-indigo-700 to-indigo-900 dark:from-slate-900 dark:to-slate-950 shadow-2xl hidden md:flex flex-col relative overflow-hidden">
      <!-- Decorator -->
      <div class="absolute -top-24 -left-24 w-48 h-48 bg-white opacity-10 rounded-full blur-2xl"></div>
      
      <div class="p-6 relative z-10 flex items-center mb-4">
        <div class="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl shadow-lg flex items-center justify-center mr-4 transform rotate-3 border border-white/30">
          <svg class="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
          </svg>
        </div>
        <h1 class="text-2xl font-black text-white tracking-tight">FamSpace</h1>
      </div>
      
      <nav class="flex-1 px-4 py-2 space-y-1 relative z-10 overflow-y-auto custom-scrollbar">
        <template v-for="item in filteredNavItems" :key="item.path">
          <div v-if="item.divider" class="h-px bg-white/10 mx-2 my-3"></div>
          <p v-else-if="item.label" class="text-[9px] font-black text-white/40 uppercase tracking-widest pl-5 mb-1 mt-4">{{ item.label }}</p>
          <router-link v-else :to="item.path" class="group flex items-center px-4 py-3 rounded-xl transition-all duration-300 hover:bg-white/10" active-class="bg-white/20 shadow-inner border border-white/10">
            <span v-if="item.emoji" class="w-5 h-5 mr-3 flex items-center justify-center text-base leading-none">{{ item.emoji }}</span>
            <svg v-else class="w-5 h-5 mr-3 text-indigo-100 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="item.iconD"/>
            </svg>
            <span class="font-medium text-indigo-50 group-hover:text-white">{{ item.name }}</span>
          </router-link>
        </template>

        <!-- Sidebar Switchers -->
        <div class="mt-6 space-y-4">
          <!-- Language -->
          <div class="px-4 space-y-2">
            <p class="text-[10px] font-black text-indigo-100 uppercase tracking-widest pl-1">{{ t('common.language') }}</p>
            <div class="grid grid-cols-3 gap-2">
              <button v-for="lang in ['en', 'id', 'ja']" :key="lang" @click="changeLang(lang)" :class="locale === lang ? 'bg-white/20 border-white/30' : 'bg-white/5 border-white/10 opacity-60 hover:opacity-100'" class="py-1.5 px-1 rounded-lg border text-[10px] font-bold text-white transition-all uppercase">{{ lang }}</button>
            </div>
          </div>
          <!-- Theme -->
          <div class="px-4">
            <button @click="themeStore.toggleTheme" class="w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-white group text-sm">
              <div class="flex items-center">
                <span v-if="themeStore.isDark" class="mr-3 text-yellow-400">☀️</span>
                <span v-else class="mr-3 text-indigo-300">🌙</span>
                <span class="font-medium">Theme</span>
              </div>
              <div class="w-8 h-4 bg-white/10 rounded-full relative p-1 transition-colors" :class="themeStore.isDark ? 'bg-indigo-500' : ''">
                <div class="w-2.5 h-2.5 bg-white rounded-full transition-transform" :class="themeStore.isDark ? 'translate-x-3.5' : ''"></div>
              </div>
            </button>
          </div>
        </div>
      </nav>

      <!-- User Profile Sidebar (Bottom) -->
      <div class="p-6 relative z-10 border-t border-white/10 mt-auto bg-black/5">
        <div class="flex items-center mb-4">
          <div class="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-400 to-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-sm border-2 border-white/20 ring-2 ring-white/5">
            {{ authStore.user?.name?.charAt(0) || 'U' }}
          </div>
          <div class="ml-3 overflow-hidden">
            <p class="text-sm font-bold text-white leading-tight truncate">{{ authStore.user?.name }}</p>
            <p class="text-[10px] text-indigo-100 uppercase tracking-widest font-black opacity-90 truncate">{{ authStore.user?.role }}</p>
          </div>
        </div>
        <button @click="logout" class="w-full py-2.5 px-4 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 rounded-xl text-[10px] font-black text-red-400 hover:text-red-300 transition-all flex items-center justify-center focus:outline-none group uppercase tracking-widest">
          <svg class="w-3 h-3 mr-2 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
          {{ t('common.signOut') }}
        </button>
      </div>
    </div>

    <!-- Main Content Area -->
    <div class="flex-1 flex flex-col min-w-0 relative h-full">
      
      <!-- Mobile Header/AppBar -->
      <header class="md:hidden bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl p-4 flex justify-between items-center shadow-lg border-b border-slate-200 dark:border-white/5 z-30 sticky top-0 safe-top">
        <div class="flex items-center">
            <div class="w-8 h-8 bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-lg shadow-sm flex items-center justify-center mr-3">
              <svg class="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
              </svg>
            </div>
            <h1 class="text-xl font-black text-slate-900 dark:text-white tracking-tight">FamSpace</h1>
        </div>
        <div class="flex items-center space-x-3">
          <button @click="themeStore.toggleTheme" class="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 active:scale-95 transition-transform">
            <span v-if="themeStore.isDark">☀️</span>
            <span v-else>🌙</span>
          </button>
          <div class="w-9 h-9 rounded-full bg-gradient-to-r from-indigo-400 to-indigo-600 border-2 border-white dark:border-slate-800 shadow-sm overflow-hidden" @click="showMobileProfile = !showMobileProfile">
            <div class="w-full h-full flex items-center justify-center text-white text-xs font-black">
                {{ authStore.user?.name?.charAt(0) || 'U' }}
            </div>
          </div>
        </div>
      </header>

      <!-- Main Router Area -->
      <main class="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-10 pb-24 md:pb-10 relative custom-scrollbar">
        <!-- Floating Notification (Mobile: Top Right, Desktop: Bottom Right) -->
        <div class="fixed top-20 right-4 md:top-auto md:bottom-10 md:right-10 z-40">
           <div class="relative">
            <button @click="showNotifications = !showNotifications" class="p-3 bg-indigo-600 hover:bg-indigo-700 rounded-full shadow-2xl border border-white/20 text-white transition-all active:scale-90 flex items-center justify-center">
              <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span v-if="persistentNotifStore.unreadCount > 0" class="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full border-2 border-white dark:border-slate-800 flex items-center justify-center text-[10px] font-black animate-bounce">{{ persistentNotifStore.unreadCount }}</span>
            </button>

            <!-- Notification Panel -->
            <transition name="pop">
                <div v-if="showNotifications" class="absolute right-0 top-14 md:top-auto md:bottom-16 w-[calc(100vw-2rem)] md:w-80 max-h-[70vh] overflow-hidden bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-indigo-100 dark:border-white/10 flex flex-col">
                  <div class="p-4 border-b border-slate-50 dark:border-white/5 flex justify-between items-center bg-slate-50/50 dark:bg-white/5">
                    <h4 class="font-black text-slate-900 dark:text-white">{{ t('common.notifications') || 'Notifikasi' }}</h4>
                    <button @click="showNotifications = false" class="text-xs font-bold text-indigo-500 uppercase tracking-widest">Tutup</button>
                  </div>
                  <div class="overflow-y-auto p-3 space-y-2 custom-scrollbar">
                    <div v-if="persistentNotifStore.notifications.length === 0" class="p-8 text-center">
                        <span class="text-3xl block mb-2 opacity-20">📭</span>
                        <p class="text-xs text-slate-400 font-medium">Belum ada notifikasi.</p>
                    </div>
                    <div v-for="n in persistentNotifStore.notifications" :key="n.id" 
                      class="p-4 rounded-2xl transition-all cursor-pointer border border-transparent hover:border-indigo-100 dark:hover:border-white/10"
                      :class="n.is_read ? 'opacity-50' : 'bg-indigo-50/50 dark:bg-indigo-500/10 shadow-sm border-indigo-100/50 dark:border-indigo-500/20'"
                      @click="persistentNotifStore.markAsRead(n.id)">
                       <div class="flex justify-between items-start mb-1">
                         <span class="text-[9px] font-black uppercase tracking-tighter text-indigo-600 dark:text-indigo-400 bg-indigo-100 dark:bg-indigo-500/20 px-2 rounded-full">{{ n.title }}</span>
                         <span class="text-[8px] font-bold text-slate-400">{{ Math.floor((new Date().getTime() - new Date(n.created_at).getTime()) / 60000) }}m ago</span>
                       </div>
                       <p class="text-sm font-bold text-slate-800 dark:text-slate-100 mt-1.5 leading-relaxed">{{ n.message }}</p>
                    </div>
                  </div>
                </div>
            </transition>
          </div>
        </div>

        <router-view v-slot="{ Component }">
          <transition name="page" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </main>

      <!-- Bottom Nav (Mobile only) -->
      <nav class="md:hidden fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-slate-950/90 backdrop-blur-xl border-t border-slate-200 dark:border-white/5 px-2 safe-bottom z-50 flex justify-around items-center h-16 shadow-[0_-10px_25px_rgba(0,0,0,0.05)]">
        <router-link v-for="item in mobileNavItems" :key="item.path" :to="item.path" 
            class="flex flex-col items-center justify-center flex-1 py-1 transition-all active:scale-90"
            active-class="active-nav">
          <div class="nav-icon relative w-10 h-7 flex items-center justify-center rounded-lg transition-all">
            <span v-if="item.emoji" class="text-xl -mt-1">{{ item.emoji }}</span>
            <svg v-else class="w-6 h-6 transition-colors text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="item.iconD"/>
            </svg>
            <div class="active-indicator absolute -top-1 w-1 h-1 bg-indigo-500 rounded-full scale-0 transition-transform"></div>
          </div>
          <span class="text-[9px] font-black uppercase tracking-tighter text-slate-400 mt-0.5">{{ item.name }}</span>
        </router-link>
        
        <!-- More Menu Toggle -->
        <button @click="showMoreMenu = true" class="flex flex-col items-center justify-center flex-1 py-1 active:scale-90">
             <div class="w-10 h-7 flex items-center justify-center rounded-lg text-slate-400">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
             </div>
             <span class="text-[9px] font-black uppercase tracking-tighter text-slate-400 mt-0.5">Lainnya</span>
        </button>
      </nav>

      <!-- More Menu Backdrop (Mobile only) -->
      <transition name="slide-up">
        <div v-if="showMoreMenu" class="md:hidden fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm" @click.self="showMoreMenu = false">
            <div class="absolute bottom-0 left-0 right-0 bg-white dark:bg-slate-900 rounded-t-[2.5rem] p-6 pb-20 shadow-2xl border-t border-indigo-100 dark:border-white/10">
                <div class="w-12 h-1 bg-slate-300 dark:bg-white/10 rounded-full mx-auto mb-6"></div>
                <div class="flex justify-between items-center mb-6 px-2">
                    <h2 class="text-xl font-black text-slate-900 dark:text-white">Menu Lainnya</h2>
                    <button @click="showMoreMenu = false" class="w-8 h-8 flex items-center justify-center bg-slate-100 dark:bg-white/10 rounded-full text-slate-500">✕</button>
                </div>
                <div class="grid grid-cols-3 gap-3">
                    <router-link v-for="item in moreNavItems" :key="item.path" :to="item.path" @click="showMoreMenu = false"
                        class="p-4 bg-slate-50 dark:bg-white/5 rounded-3xl flex flex-col items-center text-center group active:bg-indigo-50 transition-all border border-transparent active:border-indigo-100">
                        <span v-if="item.emoji" class="text-2xl mb-2">{{ item.emoji }}</span>
                        <svg v-else class="w-7 h-7 mb-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                             <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="item.iconD"/>
                        </svg>
                        <span class="text-[10px] font-black text-slate-700 dark:text-indigo-200 uppercase tracking-tighter leading-tight">{{ item.name }}</span>
                    </router-link>
                </div>
                
                <!-- Settings in More Menu -->
                <div class="mt-8 space-y-4 px-2">
                    <div class="flex items-center justify-between p-4 bg-slate-50 dark:bg-white/5 rounded-2xl">
                         <span class="text-xs font-bold text-slate-600 dark:text-green-200 uppercase tracking-widest">{{ t('common.language') }}</span>
                         <div class="flex space-x-1">
                            <button v-for="lang in ['en', 'id', 'ja']" :key="lang" @click="changeLang(lang)" :class="locale === lang ? 'bg-green-600 text-white' : 'bg-slate-200 dark:bg-white/10 text-slate-600 dark:text-slate-400'" class="px-3 py-1 rounded-lg text-[10px] font-black uppercase">{{ lang }}</button>
                         </div>
                    </div>
                    <button @click="logout" class="w-full flex items-center justify-center p-4 bg-red-50 text-red-500 dark:bg-red-500/10 dark:text-red-400 rounded-2xl font-black text-xs uppercase tracking-widest border border-red-100 dark:border-red-500/20">
                         Keluar Sesi
                    </button>
                </div>
            </div>
        </div>
      </transition>
    </div>

    <!-- Notification Toasts -->
    <Notification />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useThemeStore } from '../stores/theme'
import { useI18n } from 'vue-i18n'
import { usePersistentNotificationStore } from '../stores/persistentNotificationStore'
import Notification from '../components/Notification.vue'

const router = useRouter()
const authStore = useAuthStore()
const themeStore = useThemeStore()
const persistentNotifStore = usePersistentNotificationStore()
const { t, locale } = useI18n()

const showNotifications = ref(false)
const showMoreMenu = ref(false)
const showMobileProfile = ref(false)

const navItemsList = [
    { name: 'Dashboard', path: '/dashboard', iconD: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z', mobile: true },
    { name: 'Chores', path: '/chores', iconD: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4', mobile: true },
    { name: 'Finances', path: '/finances', iconD: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z', condition: () => authStore.isAdmin || authStore.isEditor, mobile: true },
    { divider: true },
    { label: 'Family' },
    { name: 'Members', path: '/family', iconD: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z', mobile: false },
    { name: 'Trips', path: '/trips', iconD: 'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z', mobile: true },
    { name: 'Prayer', path: '/prayer', emoji: '🕌', condition: () => authStore.isIslam, mobile: false },
    { name: 'Marriage', path: '/marriage', emoji: '💍', condition: () => authStore.isSingle, mobile: false },
    { name: 'Dapur Ibu', path: '/kitchen', emoji: '🍳', condition: () => authStore.user?.family_position === 'Mother', mobile: false },
]

const filteredNavItems = computed(() => {
    return navItemsList.filter(item => !item.condition || item.condition())
})

const mobileNavItems = computed(() => {
    return filteredNavItems.value.filter(item => item.mobile && !item.divider && !item.label)
})

const moreNavItems = computed(() => {
    return filteredNavItems.value.filter(item => !item.mobile && !item.divider && !item.label)
})

const startPolling = () => {
    persistentNotifStore.fetchNotifications()
    const interval = setInterval(() => {
        persistentNotifStore.fetchNotifications()
    }, 30000)
    onUnmounted(() => clearInterval(interval))
}

onMounted(() => {
    startPolling()
})

function logout() {
  authStore.logout()
  router.push('/login')
}

function changeLang(lang: string) {
  locale.value = lang
  localStorage.setItem('lang', lang)
}
</script>
