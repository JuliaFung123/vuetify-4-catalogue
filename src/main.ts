import 'vuetify/styles'
import './catalogue/chip.css'
import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import AtomCanvas from './views/AtomCanvas.vue'
import BlockCanvas from './views/BlockCanvas.vue'
import LayoutCanvas from './views/LayoutCanvas.vue'
import ThemeCanvas from './views/ThemeCanvas.vue'
import vuetify from './plugins/vuetify'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: '/theme/typography' },
    { path: '/theme/:name', component: ThemeCanvas, props: true },
    { path: '/layout/:name', component: LayoutCanvas, props: true },
    { path: '/atom/:name', component: AtomCanvas, props: true },
    { path: '/block/:name', component: BlockCanvas, props: true },
  ],
})

createApp(App).use(router).use(vuetify).mount('#app')
