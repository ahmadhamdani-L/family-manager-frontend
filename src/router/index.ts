import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: () => import('../pages/Login.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('../pages/Register.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/approve-invite',
      name: 'approve-invite',
      component: () => import('../pages/ApproveInvite.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/',
      component: () => import('../layouts/MainLayout.vue'),
      meta: { requiresAuth: true },
      children: [
        {
          path: '',
          redirect: '/dashboard'
        },
        {
          path: 'dashboard',
          name: 'dashboard',
          component: () => import('../pages/Dashboard.vue')
        },
        {
          path: 'chores',
          name: 'chores',
          component: () => import('../pages/Chores.vue')
        },
        {
          path: 'finances',
          name: 'finances',
          component: () => import('../pages/Finances.vue')
        },
        {
          path: 'trips',
          name: 'trips',
          component: () => import('../pages/Trips.vue')
        },
        {
          path: 'family',
          name: 'family',
          component: () => import('../pages/FamilyMembers.vue')
        },
        {
          path: 'prayer',
          name: 'prayer',
          component: () => import('../pages/PrayerTracker.vue')
        },
        {
          path: 'marriage',
          name: 'marriage',
          component: () => import('../pages/MarriagePlanner.vue')
        },
        {
          path: 'kitchen',
          name: 'kitchen',
          component: () => import('../pages/Kitchen.vue')
        },
        {
          path: 'invitations',
          name: 'invitations',
          component: () => import('../pages/Invitations.vue')
        },
        {
          path: 'approvals',
          name: 'approvals',
          component: () => import('../pages/Approvals.vue')
        }
      ]
    }
  ]
})

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next('/login')
  } else if ((to.name === 'login' || to.name === 'register') && authStore.isAuthenticated) {
    next('/dashboard')
  } else {
    next()
  }
})

export default router
