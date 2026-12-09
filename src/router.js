import { createRouter, createWebHistory } from 'vue-router'
import Home from './views/Home.vue'
import Menu from './views/Menu.vue'
import Order from './views/Order.vue'
import Story from './views/Story.vue'
import Contact from './views/Contact.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: Home },
    { path: '/menu', name: 'menu', component: Menu },
    { path: '/order', name: 'order', component: Order },
    { path: '/story', name: 'story', component: Story },
    { path: '/contact', name: 'contact', component: Contact },
  ],
  scrollBehavior: () => ({ top: 0 }),
})
