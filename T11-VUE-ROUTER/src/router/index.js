import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import FilmView from '../views/FilmView.vue'
import DetailFilmView from '../views/DetailFilmView.vue'
import TentangView from '../views/TentangView.vue'
import NotFoundView from '../views/NotFoundView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'beranda', component: HomeView },
    { path: '/film', name: 'film', component: FilmView },
    { path: '/film/:id', name: 'detail-film', component: DetailFilmView },
    { path: '/tentang', name: 'tentang', component: TentangView },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView },
  ],
})

export default router
