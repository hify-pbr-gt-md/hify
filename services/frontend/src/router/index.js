import { createRouter, createWebHistory } from 'vue-router'
import Index from '../pages/Index.vue'
import Login from '@pages/Login.vue'
import Registration from '@pages/Registration.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'index',
      component: Index,
      meta: {
        title: 'Hify: Home'
      }
    },
    {
      path: '/login',
      name: 'login',
      component: Login,
      meta: {
        title: 'Hify: Log in'
      }
    },
    {
      path: '/registration',
      name: 'Registration',
      component: Registration,
      meta: {
        title: 'Hify: Registration'
      }
    }
  ],
})

export default router
