// src/services/api.js
export const API_BASE = (import.meta.env.VITE_API_URL || "http://localhost:3000").replace(/\/$/, "");

export function resolvePosterUrl(posterUrl) {
  if (!posterUrl) return "";
  if (/^https?:\/\//i.test(posterUrl)) return posterUrl;
  const normalized = posterUrl.startsWith("/") ? posterUrl : `/${posterUrl}`;
  return `${API_BASE}${normalized}`;
}

export async function api(path, options = {}) {
  const token = localStorage.getItem("pwl_token");
  const headers = {
    ...(options.body ? { "Content-Type": "application/json" } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers ?? {}),
  };

  let res;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers,
      body: options.body && typeof options.body !== "string" ? JSON.stringify(options.body) : options.body,
    });
  } catch {
    throw new Error("Tidak dapat terhubung ke server API. Pastikan backend sedang berjalan.");
  }

  if (res.status === 204) return null;

  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }

  if (!res.ok) {
    if (res.status === 401 && token && !path.startsWith("/api/auth/login")) {
      localStorage.removeItem("pwl_token");
      localStorage.removeItem("pwl_user");
    }
    const pesan = data?.error?.pesan || `Permintaan gagal (status ${res.status})`;
    const err = new Error(pesan);
    err.status = res.status;
    err.kode = data?.error?.kode;
    throw err;
  }

  return data;
}
