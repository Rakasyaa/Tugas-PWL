import { createRouter, createWebHistory } from "vue-router";
import { useAuth } from "../stores/auth";

import HomeView from "../views/HomeView.vue";
import FilmView from "../views/FilmView.vue";
import DetailFilmView from "../views/DetailFilmView.vue";
import GenreView from "../views/GenreView.vue";
import WatchlistView from "../views/WatchlistView.vue";
import AdminFilmView from "../views/AdminFilmView.vue";
import LoginView from "../views/LoginView.vue";
import RegisterView from "../views/RegisterView.vue";
import TentangView from "../views/TentangView.vue";
import NotFoundView from "../views/NotFoundView.vue";

const router = createRouter({
  history: createWebHistory(),
  scrollBehavior() {
    return { top: 0 };
  },
  routes: [
    { path: "/", name: "home", component: HomeView },
    { path: "/film", name: "film", component: FilmView },
    { path: "/film/:id", name: "detail-film", component: DetailFilmView },
    { path: "/genre", name: "genre", component: GenreView },
    {
      path: "/watchlist",
      name: "watchlist",
      component: WatchlistView,
      meta: { requiresAuth: true },
    },
    {
      path: "/admin/film",
      name: "admin-film",
      component: AdminFilmView,
      meta: { requiresAuth: true, requiresAdmin: true },
    },
    {
      path: "/login",
      name: "login",
      component: LoginView,
      meta: { guestOnly: true },
    },
    {
      path: "/register",
      name: "register",
      component: RegisterView,
      meta: { guestOnly: true },
    },
    { path: "/tentang", name: "tentang", component: TentangView },
    { path: "/:pathMatch(.*)*", name: "not-found", component: NotFoundView },
  ],
});

router.beforeEach((to) => {
  const { isLoggedIn, isAdmin } = useAuth();

  if (to.meta.requiresAuth && !isLoggedIn.value) {
    return { name: "login", query: { redirect: to.fullPath } };
  }

  if (to.meta.requiresAdmin && !isAdmin.value) {
    return { name: "film", query: { forbidden: "1" } };
  }

  if (to.meta.guestOnly && isLoggedIn.value) {
    return { name: "film" };
  }

  return true;
});

export default router;
