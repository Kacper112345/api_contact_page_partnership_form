import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/components/Home.vue'
import PartnerShip from '@/components/Partnership.vue'
import Contact from '@/components/Contact.vue'
import Form from '@/components/Form.vue'
const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/partnership',
    name: 'PartnerShip',
    component: PartnerShip
  },
  {
    path: '/contact',
    name: 'Contact',
    component: Contact
  },
{
  path: '/form',
  name: 'Form',
  component: Form
}
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router