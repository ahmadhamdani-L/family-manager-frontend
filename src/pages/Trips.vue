<template>
  <div class="h-full flex flex-col pt-2 pb-6">
    <div class="flex justify-between items-end mb-10">
      <div>
        <h2 class="text-4xl font-black text-gray-900 dark:text-white tracking-tight">{{ t('trips.title') }}</h2>
        <p class="text-gray-600 dark:text-slate-300 mt-1 text-lg">{{ t('trips.subtitle') }}</p>
      </div>
      <button @click="showAddModal = true" class="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-2xl hover:from-purple-500 hover:to-pink-500 shadow-xl shadow-purple-500/20 text-sm font-bold transition-all transform hover:-translate-y-1 active:scale-95 flex items-center group">
        <svg class="w-5 h-5 mr-2 group-hover:rotate-90 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4"></path></svg> 
        {{ t('trips.btnNewTrip') }}
      </button>
    </div>
    
    <!-- Error State -->

    <!-- Layout: List of Trips vs Current Trip Details -->
    <div class="flex-1 flex flex-col lg:flex-row gap-8 overflow-hidden">
      
      <!-- Trips List -->
      <div class="lg:w-1/3 bg-white dark:bg-slate-900 shadow-sm rounded-[2.5rem] border border-gray-100 dark:border-white/5 flex flex-col relative overflow-hidden">
         <div class="absolute top-0 w-full h-1.5 bg-gradient-to-r from-purple-500 to-pink-500"></div>
        <div class="p-6 border-b border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-slate-800/20">
          <h3 class="font-black text-gray-800 dark:text-white flex items-center uppercase tracking-widest text-xs">
            <svg class="w-4 h-4 mr-3 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            {{ t('trips.upcoming') }}
          </h3>
        </div>
        <div class="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
          <div v-for="trip in tripStore.trips" :key="trip.id" 
               @click="selectTrip(trip.id)"
               :class="['p-5 rounded-2xl cursor-pointer transition-all border group relative overflow-hidden', 
                        tripStore.currentTrip?.id === trip.id ? 'border-purple-200 dark:border-purple-500/30 bg-purple-50 dark:bg-purple-500/5 shadow-lg transform scale-[1.02]' : 'border-transparent bg-gray-50 dark:bg-slate-800/40 hover:bg-white dark:hover:bg-slate-800 hover:border-gray-200 dark:hover:border-white/10 hover:shadow-md']">
            <div v-if="tripStore.currentTrip?.id === trip.id" class="absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b from-purple-500 to-pink-500"></div>
            <h4 :class="['font-bold text-lg', tripStore.currentTrip?.id === trip.id ? 'text-purple-900 dark:text-purple-300' : 'text-gray-800 dark:text-slate-300 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors']">{{ trip.destination }}</h4>
            <p class="text-xs text-gray-600 dark:text-slate-400 mt-2 font-black uppercase tracking-widest">{{ formatDate(trip.start_date) }} - {{ formatDate(trip.end_date) }}</p>
          </div>
          <div v-if="tripStore.trips.length === 0" class="flex flex-col items-center justify-center py-16 opacity-30 grayscale">
            <svg class="h-20 w-20 mb-6 text-gray-300 dark:text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span class="text-sm font-bold text-gray-500 dark:text-slate-500 uppercase tracking-widest text-center">{{ t('trips.noTrips') }}</span>
          </div>
        </div>
      </div>

      <!-- Trip Details Panel -->
      <div class="lg:w-2/3 bg-white dark:bg-slate-900 shadow-sm rounded-[3rem] border border-gray-100 dark:border-white/5 flex flex-col overflow-hidden" v-if="tripStore.currentTrip">
        <div class="p-10 border-b border-gray-100 dark:border-white/5 bg-gradient-to-br from-purple-800 via-purple-900 to-indigo-950 text-white relative overflow-hidden">
           <div class="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:30px_30px]"></div>
           <div class="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-pink-500/20 rounded-full blur-[100px]"></div>
          <div class="relative z-10">
            <h3 class="text-4xl font-black drop-shadow-2xl tracking-tight">{{ tripStore.currentTrip.destination }}</h3>
            <p class="mt-3 text-purple-100/80 font-medium text-xl max-w-2xl leading-relaxed">{{ tripStore.currentTrip.description || t('trips.noDescription') }}</p>
            <div class="mt-8 flex flex-wrap gap-4 text-xs font-black uppercase tracking-widest">
              <span class="bg-white/10 backdrop-blur-xl px-5 py-2 rounded-2xl border border-white/10 shadow-lg">{{ t('trips.start') }}: {{ formatDate(tripStore.currentTrip.start_date) }}</span>
              <span class="bg-white/10 backdrop-blur-xl px-5 py-2 rounded-2xl border border-white/10 shadow-lg">{{ t('trips.ends') }}: {{ formatDate(tripStore.currentTrip.end_date) }}</span>
            </div>
          </div>
        </div>

        <div class="flex-1 overflow-y-auto p-10 grid grid-cols-1 md:grid-cols-2 gap-12 bg-gray-50/20 dark:bg-slate-950/20 custom-scrollbar">
          
          <!-- Itinerary -->
          <div>
            <div class="flex justify-between items-center mb-8">
              <h4 class="font-black text-gray-900 dark:text-white text-xl flex items-center uppercase tracking-tight">
                 <svg class="w-5 h-5 mr-3 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                 {{ t('trips.itinerary') }}
              </h4>
              <button @click="showItineraryModal = true" class="text-[10px] bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 hover:bg-purple-600 hover:text-white dark:hover:bg-purple-500 px-4 py-2 rounded-xl font-black uppercase tracking-widest transition-all active:scale-95 shadow-sm">
                {{ t('trips.btnAddPlan') }}
              </button>
            </div>
            <div class="space-y-5">
              <div v-for="item in sortedActivities" :key="item.id" class="bg-white dark:bg-slate-800 p-6 rounded-[1.5rem] shadow-sm border border-gray-100 dark:border-white/5 border-l-4 border-l-purple-500 hover:shadow-xl hover:border-purple-200 dark:hover:border-purple-500/20 transition-all group">
                <div class="flex justify-between items-center mb-3">
                  <span class="text-[10px] font-black text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-500/10 px-3 py-1 rounded-full uppercase tracking-widest">{{ formatDate(item.activity_date) }}</span>
                  <span class="text-[10px] font-black text-gray-400 dark:text-slate-500 bg-gray-100 dark:bg-slate-700/50 px-3 py-1 rounded-full flex items-center tracking-widest uppercase">
                     <svg class="w-3 h-3 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                     {{ item.location || 'Anywhere' }}
                  </span>
                </div>
                <p class="text-gray-900 dark:text-white font-bold text-lg leading-snug group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">{{ item.activity }}</p>
              </div>
              <div v-if="!tripStore.currentTrip.activities?.length" class="bg-gray-100/50 dark:bg-slate-800/50 rounded-[2rem] p-10 border-2 border-dashed border-gray-200 dark:border-white/5 text-center grayscale opacity-50">
                 <p class="text-xs font-black uppercase tracking-widest text-gray-500 dark:text-slate-500 text-center">{{ t('trips.noPlans') }}</p>
              </div>
            </div>
          </div>

          <!-- Packing/Checklist -->
          <div>
            <div class="flex justify-between items-center mb-8">
              <h4 class="font-black text-gray-900 dark:text-white text-xl flex items-center uppercase tracking-tight">
                 <svg class="w-5 h-5 mr-3 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path></svg>
                 {{ t('trips.packingList') }}
              </h4>
              <button @click="showChecklistModal = true" class="text-[10px] bg-pink-100 dark:bg-pink-500/20 text-pink-700 dark:text-pink-300 hover:bg-pink-600 hover:text-white dark:hover:bg-pink-500 px-4 py-2 rounded-xl font-black uppercase tracking-widest transition-all active:scale-95 shadow-sm">
                {{ t('trips.btnAddItem') }}
              </button>
            </div>
            <div class="bg-white dark:bg-slate-800 rounded-[2rem] shadow-sm border border-gray-100 dark:border-white/5 overflow-hidden">
              <ul class="divide-y divide-gray-100 dark:divide-white/5">
                <li v-for="item in tripStore.currentTrip.checklists" :key="item.id" class="p-5 flex items-center hover:bg-gray-50 dark:hover:bg-slate-700/30 transition-all group">
                  <div class="relative flex items-center justify-center">
                    <input type="checkbox" :checked="item.is_done" @change="e => toggleItem(item.id, (e.target as HTMLInputElement).checked)" 
                          class="peer h-6 w-6 text-pink-500 focus:ring-pink-500 border-gray-300 dark:border-slate-600 dark:bg-slate-700 rounded-lg cursor-pointer transition-all">
                  </div>
                  <span :class="['ml-5 flex-1 font-bold text-lg transition-all', item.is_done ? 'line-through text-gray-400 dark:text-slate-600 decoration-2' : 'text-gray-700 dark:text-slate-200']">
                    {{ item.item_name }} 
                  </span>
                </li>
              </ul>
              <div v-if="!tripStore.currentTrip.checklists?.length" class="p-12 text-center bg-gray-50/50 dark:bg-slate-800/50 grayscale opacity-50">
                 <p class="text-xs font-black uppercase tracking-widest text-gray-600 dark:text-slate-400">{{ t('trips.emptyChecklist') }}</p>
              </div>
            </div>
          </div>

        </div>
      </div>
      
      <!-- Empty Selection State -->
      <div v-else class="lg:w-2/3 bg-gray-50/30 dark:bg-slate-900/30 rounded-[3rem] border-4 border-gray-200 dark:border-white/5 border-dashed flex flex-col items-center justify-center p-16 text-center group">
        <div class="w-32 h-32 bg-white dark:bg-slate-800 rounded-[2.5rem] shadow-xl flex items-center justify-center mb-10 transform group-hover:rotate-6 transition-transform duration-700">
           <svg class="h-16 w-16 text-purple-200 dark:text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <span class="text-3xl font-black text-gray-900 dark:text-white mb-4 tracking-tight uppercase">{{ t('trips.selectTrip') }}</span>
        <span class="text-lg text-gray-500 dark:text-slate-400 max-w-sm leading-relaxed">{{ t('trips.selectTripDesc') }}</span>
      </div>

    </div>

    <!-- Modals -->
    <!-- Add Trip -->
    <div v-if="showAddModal" class="fixed inset-0 bg-slate-950/60 dark:bg-black/80 backdrop-blur-md flex justify-center items-center z-50 p-4">
      <div class="bg-white dark:bg-slate-900 p-10 rounded-[3rem] shadow-[0_35px_60px_-15px_rgba(0,0,0,0.5)] w-full max-w-md relative border border-white/10 group">
        <div class="absolute -top-12 left-1/2 transform -translate-x-1/2 w-24 h-24 bg-gradient-to-br from-purple-600 to-indigo-700 rounded-[2rem] flex items-center justify-center shadow-2xl border-4 border-white dark:border-slate-900 rotate-6 group-hover:rotate-0 transition-transform duration-500">
           <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
        </div>
        <h3 class="text-3xl font-black text-center text-gray-900 dark:text-white mt-10 mb-8 tracking-tight">{{ t('trips.modalNewTrip') }}</h3>
        <form @submit.prevent="submitTrip" class="space-y-6">
          <div>
            <label class="block text-[10px] font-black uppercase tracking-widest text-gray-600 dark:text-slate-300 mb-2 ml-1">{{ t('trips.labelDestination') }}</label>
            <input v-model="tripForm.destination" type="text" required :placeholder="t('trips.placeholderDestination')" class="block w-full bg-gray-50 dark:bg-slate-800 border border-transparent focus:bg-white dark:focus:bg-slate-950 border-gray-200 dark:border-white/5 rounded-2xl shadow-sm p-4 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-gray-900 dark:text-white transition-all">
          </div>
          <div>
            <label class="block text-[10px] font-black uppercase tracking-widest text-gray-500 dark:text-slate-400 mb-2 ml-1">{{ t('common.description') }}</label>
            <input v-model="tripForm.description" type="text" class="block w-full bg-gray-50 dark:bg-slate-800 border border-transparent focus:bg-white dark:focus:bg-slate-950 border-gray-200 dark:border-white/5 rounded-2xl shadow-sm p-4 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-gray-900 dark:text-white transition-all">
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-[10px] font-black uppercase tracking-widest text-gray-500 dark:text-slate-400 mb-2 ml-1">{{ t('trips.labelStartDate') }}</label>
              <input v-model="tripForm.start_date" type="date" required class="block w-full bg-gray-50 dark:bg-slate-800 border-transparent border-gray-200 dark:border-white/5 rounded-2xl shadow-sm p-4 text-gray-900 dark:text-white transition-all cursor-pointer">
            </div>
            <div>
              <label class="block text-[10px] font-black uppercase tracking-widest text-gray-500 dark:text-slate-400 mb-2 ml-1">{{ t('trips.labelEndDate') }}</label>
              <input v-model="tripForm.end_date" type="date" required class="block w-full bg-gray-50 dark:bg-slate-800 border-transparent border-gray-200 dark:border-white/5 rounded-2xl shadow-sm p-4 text-gray-900 dark:text-white transition-all cursor-pointer">
            </div>
          </div>
          <div class="flex gap-4 mt-10 pt-6 border-t border-gray-100 dark:border-white/5">
            <button type="button" @click="showAddModal = false" class="flex-1 py-4 bg-gray-100 dark:bg-slate-800 rounded-2xl text-xs font-black uppercase tracking-widest text-gray-600 dark:text-slate-400 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors">
              {{ t('chores.btnCancel') }}
            </button>
            <button type="submit" :disabled="submitting" class="flex-1 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl text-xs font-black uppercase tracking-widest text-white hover:drop-shadow-xl hover:scale-[1.02] transition-all disabled:opacity-50 disabled:grayscale flex items-center justify-center">
              <span v-if="submitting" class="mr-2 h-3 w-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
              {{ submitting ? t('trips.btnCreating') || 'Creating...' : t('trips.btnNewTrip') }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Add Itinerary -->
    <div v-if="showItineraryModal" class="fixed inset-0 bg-slate-950/60 dark:bg-black/80 backdrop-blur-md flex justify-center items-center z-50 p-4">
      <div class="bg-white dark:bg-slate-900 p-8 rounded-[3rem] shadow-2xl w-full max-w-md relative border border-white/10">
        <h3 class="text-3xl font-black text-center text-gray-900 dark:text-white mb-8 tracking-tight uppercase">{{ t('trips.modalAddActivity') }}</h3>
        <form @submit.prevent="submitItinerary" class="space-y-6">
          <div>
            <label class="block text-[10px] font-black uppercase tracking-widest text-gray-500 dark:text-slate-400 mb-2 ml-1 text-xs">{{ t('trips.labelDate') }}</label>
            <input v-model="itineraryForm.date" type="date" required class="block w-full bg-gray-50 dark:bg-slate-800 border-gray-200 dark:border-white/5 rounded-2xl p-4 focus:ring-2 focus:ring-purple-500 text-gray-900 dark:text-white transition-all">
          </div>
          <div>
            <label class="block text-[10px] font-black uppercase tracking-widest text-gray-500 dark:text-slate-400 mb-2 ml-1 text-xs">{{ t('trips.labelActivity') }}</label>
            <input v-model="itineraryForm.activity" type="text" required :placeholder="t('trips.placeholderActivity')" class="block w-full bg-gray-50 dark:bg-slate-800 border-gray-200 dark:border-white/5 rounded-2xl p-4 focus:ring-2 focus:ring-purple-500 text-gray-900 dark:text-white transition-all">
          </div>
          <div>
            <label class="block text-[10px] font-black uppercase tracking-widest text-gray-500 dark:text-slate-400 mb-2 ml-1 text-xs">{{ t('trips.labelLocation') }}</label>
            <input v-model="itineraryForm.location" type="text" :placeholder="t('trips.placeholderLocation')" class="block w-full bg-gray-50 dark:bg-slate-800 border-gray-200 dark:border-white/5 rounded-2xl p-4 focus:ring-2 focus:ring-purple-500 text-gray-900 dark:text-white transition-all">
          </div>
          <div class="flex gap-4 mt-8 pt-6 border-t border-gray-100 dark:border-white/5">
            <button type="button" @click="showItineraryModal = false" class="flex-1 py-4 bg-gray-100 dark:bg-slate-800 rounded-2xl text-[10px] font-black uppercase tracking-widest text-gray-600 dark:text-slate-400">{{ t('chores.btnCancel') }}</button>
            <button type="submit" :disabled="submitting" class="flex-1 py-4 bg-purple-600 rounded-2xl text-[10px] font-black uppercase tracking-widest text-white shadow-xl shadow-purple-500/20 hover:scale-105 transition-all disabled:opacity-50 disabled:grayscale flex items-center justify-center">
              <span v-if="submitting" class="mr-2 h-3 w-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
              {{ submitting ? t('trips.btnAdding') || 'Adding...' : t('trips.btnAddPlan') }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Add Checklist -->
    <div v-if="showChecklistModal" class="fixed inset-0 bg-slate-950/60 dark:bg-black/80 backdrop-blur-md flex justify-center items-center z-50 p-4">
      <div class="bg-white dark:bg-slate-900 p-10 rounded-[3rem] shadow-2xl w-full max-w-sm relative border border-white/10 group">
        <h3 class="text-3xl font-black text-center text-gray-900 dark:text-white mb-8 tracking-tight uppercase">{{ t('trips.modalAddItem') }}</h3>
        <form @submit.prevent="submitChecklist" class="space-y-6">
          <div>
            <label class="block text-[10px] font-black uppercase tracking-widest text-gray-500 dark:text-slate-400 mb-2 ml-1 text-xs">{{ t('trips.labelItem') }}</label>
            <input v-model="checklistForm.item" type="text" required :placeholder="t('trips.placeholderItem')" class="block w-full bg-gray-50 dark:bg-slate-800 border-gray-200 dark:border-white/5 rounded-2xl p-4 focus:ring-2 focus:ring-pink-500 text-gray-900 dark:text-white transition-all">
          </div>
          <div>
            <label class="block text-[10px] font-black uppercase tracking-widest text-gray-500 dark:text-slate-400 mb-2 ml-1 text-xs">{{ t('trips.labelQuantity') }}</label>
            <input v-model.number="checklistForm.quantity" type="number" min="1" required class="block w-full bg-gray-50 dark:bg-slate-800 border-gray-200 dark:border-white/5 rounded-2xl p-4 focus:ring-2 focus:ring-pink-500 text-gray-900 dark:text-white transition-all">
          </div>
          <div class="flex gap-4 mt-8 pt-6 border-t border-gray-100 dark:border-white/5">
            <button type="button" @click="showChecklistModal = false" class="flex-1 py-4 bg-gray-100 dark:bg-slate-800 rounded-2xl text-[10px] font-black uppercase tracking-widest text-gray-600 dark:text-slate-400">{{ t('chores.btnCancel') }}</button>
            <button type="submit" :disabled="submitting" class="flex-1 py-4 bg-pink-600 rounded-2xl text-[10px] font-black uppercase tracking-widest text-white shadow-xl shadow-pink-500/20 hover:scale-105 transition-all disabled:opacity-50 disabled:grayscale flex items-center justify-center">
              <span v-if="submitting" class="mr-2 h-3 w-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
              {{ submitting ? t('trips.btnAdding') || 'Adding...' : t('trips.btnAddItem') }}
            </button>
          </div>
        </form>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useTripStore } from '../stores/tripStore'
import { useNotificationStore } from '../stores/notification'
import { useI18n } from 'vue-i18n'

const tripStore = useTripStore()
const notificationStore = useNotificationStore()
const { t } = useI18n()

const showAddModal = ref(false)
const showItineraryModal = ref(false)
const showChecklistModal = ref(false)
const submitting = ref(false)

const today = new Date().toISOString().split('T')[0]

const tripForm = ref({ destination: '', description: '', start_date: today, end_date: today })
const itineraryForm = ref({ date: today, activity: '', location: '' })
const checklistForm = ref({ item: '', quantity: 1 })

onMounted(() => {
  tripStore.fetchTrips()
})

const sortedActivities = computed(() => {
  if (!tripStore.currentTrip?.activities) return []
  return [...tripStore.currentTrip.activities].sort((a, b) => new Date(a.activity_date).getTime() - new Date(b.activity_date).getTime())
})

function formatDate(dateString: string) {
  try {
    const locale = localStorage.getItem('lang') === 'id' ? 'id-ID' : (localStorage.getItem('lang') === 'ja' ? 'ja-JP' : 'en-US')
    return new Date(dateString).toLocaleDateString(locale, { month: 'short', day: 'numeric', year: 'numeric' })
  } catch (e) {
    return new Date(dateString).toLocaleDateString()
  }
}

async function selectTrip(id: string) {
  await tripStore.fetchTripDetails(id)
  if (tripStore.currentTrip) {
    itineraryForm.value.date = tripStore.currentTrip.start_date.split('T')[0]
  }
}

async function submitTrip() {
  try {
    submitting.value = true
    const data = {
      ...tripForm.value,
      start_date: String(tripForm.value.start_date || today),
      end_date: String(tripForm.value.end_date || today),
    }
    await tripStore.addTrip(data)
    notificationStore.success(t('trips.tripAdded') || 'Trip created successfully!')
    showAddModal.value = false
    tripForm.value = { destination: '', description: '', start_date: today, end_date: today }
  } catch (e) {
    console.error(e)
  } finally {
    submitting.value = false
  }
}

async function submitItinerary() {
  if (!tripStore.currentTrip) return
  try {
    submitting.value = true
    const data = {
      ...itineraryForm.value,
      activity_date: String(itineraryForm.value.date || today)
    }
    await tripStore.createActivity(tripStore.currentTrip.id, data)
    notificationStore.success(t('trips.planAdded') || 'Activity added to itinerary!')
    showItineraryModal.value = false
    itineraryForm.value = { date: tripStore.currentTrip.trip.start_date.split('T')[0], activity: '', location: '' }
  } catch (e) { 
    console.error(e) 
  } finally {
    submitting.value = false
  }
}

async function submitChecklist() {
  if (!tripStore.currentTrip) return
  try {
    submitting.value = true
    await tripStore.createChecklist(tripStore.currentTrip.id, checklistForm.value)
    notificationStore.success(t('trips.itemAdded') || 'Item added to packing list!')
    showChecklistModal.value = false
    checklistForm.value = { item: '', quantity: 1 }
  } catch (e) { 
    console.error(e) 
  } finally {
    submitting.value = false
  }
}

async function toggleItem(checklistId: string, isDone: boolean) {
  if (!tripStore.currentTrip) return
  await tripStore.updateChecklistStatus(tripStore.currentTrip.id, checklistId, isDone)
}
</script>

<style scoped>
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
