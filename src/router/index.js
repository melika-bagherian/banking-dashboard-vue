import { createRouter, createWebHistory } from 'vue-router'
import Login from '../components/pages/Login-page.vue'
import { useLoadingStore } from '@/store/loading'
// import { getAccessToken } from '@/services/user'
const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: { name: 'login' },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'notFound',
      component: () => import('@/components/general/notFound-component.vue'),
    },

    {
      path: '/login',
      name: 'login',
      component: Login,
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      meta: { requiresAuth: false },
      component: () => import('@/components/pages/Dashboard-page.vue'),
    },
    {
      path: '/kyc',
      name: 'kyc',
      component: () => import('@/components/pages/Kyc-page.vue'),
      meta: { requiresAuth: true },
      redirect: { name: 'kycInfo' },
      children: [
        {
          path: 'Info',
          name: 'kycInfo',
          component: () => import('@/components/pages/kyc-dashboard/Kyc-info.vue'),
        },
        {
          path: 'Image',
          name: 'kycImage',
          component: () => import('@/components/pages/kyc-dashboard/Kyc-image.vue'),
        },
        {
          path: 'Submit',
          name: 'kycSubmit',
          component: () => import('@/components/pages/kyc-dashboard/Kyc-submit.vue'),
        },
      ],
    },
  ],
})
router.beforeEach((from) => {
  if (from.name !== 'login') {
    const useLoadStore = useLoadingStore()
    useLoadStore.start()
  }
})
router.afterEach(() => {
  const useLoadStore = useLoadingStore()
  useLoadStore.stop()
})

// router.beforeEach((to) => {
//   const isLoggedIn = getAccessToken()

//   if (to.meta.requiresAuth && !isLoggedIn) {
//     router.replace({ name: 'login' })
//   }
// })

export default router
