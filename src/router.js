import { createRouter, createWebHashHistory } from 'vue-router'
import { session, isAdmin } from './store'

import Login from './views/Login.vue'
import RepairList from './views/RepairList.vue'
import RepairForm from './views/RepairForm.vue'

const routes = [
  { path: '/login', component: Login, meta: { public: true } },
  { path: '/', redirect: '/repairs' },
  { path: '/repairs', component: RepairList },
  { path: '/repairs/new', component: RepairForm },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

// ตรวจสิทธิ์ก่อนเข้าแต่ละหน้า
router.beforeEach((to) => {
  if (!to.meta.public && !session.userId) return '/login'
  if (to.meta.adminOnly && !isAdmin()) return '/'
})

export default router
