import { createRouter, createWebHistory } from 'vue-router'
import Admin from '../views/Admin.vue'
import AnnouncementManagement from '../views/AnnouncementManagement.vue'
import Landingpage from '../views/Landingpage.vue'
import Organizations from '../views/Organizations.vue'

const routes = [
  {
    path: '/',
    name: 'Landingpage',
    component: Landingpage
  },
  {
    path: '/organizations',
    name: 'Organizations',
    component: Organizations
  },
  {
    path: '/admin',
    name: 'Admin',
    component: Admin
  },
  // 2. Add the new route for announcements
  {
    path: '/announcements',
    name: 'AnnouncementManagement',
    component: AnnouncementManagement,
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router