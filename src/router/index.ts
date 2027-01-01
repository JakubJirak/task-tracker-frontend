import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import NotFound from '../components/NotFound.vue'
import DashboardLayout from '@/views/Dashboard/DashboardLayout.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, from, savedPosition) {
    // Only the landing page manages scrolling; the dashboard keeps its behaviour.
    if (to.name !== 'home' && from.name !== 'home') return
    if (savedPosition) return savedPosition

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const behavior = to.name === from.name && !reducedMotion ? 'smooth' : 'auto'
    // 64px offset = height of the sticky navbar
    return to.hash ? { el: to.hash, top: 64, behavior } : { top: 0, behavior }
  },
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('../views/RegisterView.vue'),
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/LoginView.vue'),
    },
    {
      path: '/dashboard',
      component: DashboardLayout,
      children: [
        {
          path: '',
          name: 'dashboard',
          component: () => import('../views/Dashboard/DashboardView.vue'),
        },
        {
          path: 'projects',
          name: 'projects',
          component: () => import('../views/Dashboard/Projects/ProjectsView.vue'),
        },
        {
          path: 'projects/:id',
          name: 'each-project',
          component: () => import('../views/Dashboard/Projects/EachProjectView.vue'),
        },
        {
          path: 'calendar',
          name: 'calendar',
          component: () => import('../views/Dashboard/CalendarView.vue'),
        },
        {
          path: 'tasks',
          name: 'tasks',
          component: () => import('../views/Dashboard/TasksView.vue'),
        },
        {
          path: 'reminders',
          name: 'reminders',
          component: () => import('../views/Dashboard/RemindersView.vue'),
        },
        {
          path: 'school',
          name: 'school',
          component: () => import('../views/Dashboard/SchoolView.vue'),
        },
        {
          path: 'others/stats',
          name: 'stats',
          component: () => import('../views/Dashboard/StatsView.vue'),
        },
        {
          path: 'others/tags',
          name: 'tags',
          component: () => import('../views/Dashboard/TagsView.vue'),
        },
        {
          path: 'others/profile',
          name: 'profil',
          component: () => import('../views/Dashboard/ProfilView.vue'),
        },
      ],
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: NotFound,
    },
  ],
})

export default router
