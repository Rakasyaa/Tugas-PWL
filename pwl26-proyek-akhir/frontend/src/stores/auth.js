// src/stores/auth.js
import { computed, reactive } from "vue";
import { api } from "../services/api";

function bacaUserTersimpan() {
  try {
    const raw = localStorage.getItem("pwl_user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

const state = reactive({
  token: localStorage.getItem("pwl_token") || "",
  user: bacaUserTersimpan(),
});

export function useAuth() {
  const isLoggedIn = computed(() => Boolean(state.token && state.user));
  const isAdmin = computed(() => state.user?.role === "ADMIN");

  function simpanSesi(token, user) {
    state.token = token;
    state.user = user;
    localStorage.setItem("pwl_token", token);
    localStorage.setItem("pwl_user", JSON.stringify(user));
  }

  function logout() {
    state.token = "";
    state.user = null;
    localStorage.removeItem("pwl_token");
    localStorage.removeItem("pwl_user");
  }

  async function login({ email, password }) {
    const hasil = await api("/api/auth/login", {
      method: "POST",
      body: { email, password },
    });
    simpanSesi(hasil.token, hasil.user);
    return hasil.user;
  }

  async function register({ nama, email, password }) {
    return api("/api/auth/register", {
      method: "POST",
      body: { nama, email, password },
    });
  }

  async function sinkronProfil() {
    if (!state.token) return null;
    try {
      const hasil = await api("/api/auth/me");
      state.user = hasil.data;
      localStorage.setItem("pwl_user", JSON.stringify(hasil.data));
      return hasil.data;
    } catch {
      logout();
      return null;
    }
  }

  return {
    state,
    isLoggedIn,
    isAdmin,
    login,
    register,
    logout,
    sinkronProfil,
  };
}
