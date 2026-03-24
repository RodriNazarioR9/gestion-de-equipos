import EquiposView from '../views/EquiposView.vue'
import JugadoresView from '../views/JugadoresView.vue'
import CategoriasView from '../views/CategoriasView.vue'
import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'
import DeportesView from '../views/DeportesView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/about',
      name: 'about',
      component: AboutView
    },
    {
      path: '/deportes',
      name: 'deportes',
      component: DeportesView
    },
    {
      path: '/categorias',
      name: 'categorias',
      component: CategoriasView
    },
    {
      path: '/jugadores',
      name: 'jugadores',
      component: JugadoresView
    },
    {
      path: '/equipos',
      name: 'equipos',
      component: EquiposView
    }
  ]
})

export default router
