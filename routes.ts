const API_BASE = "/api";
const SNEAKERS_ROOT = `${API_BASE}/sneakers`;
const ORDERS_ROOT = `${API_BASE}/orders`;

/**
 * Серверные маршруты (используются для запросов)
 */
export const API_ROUTES = {
  BASE_URL: process.env.NEXT_PUBLIC_API_URL,
  BASE_API: API_BASE,
  SNEAKERS: {
    ROOT: SNEAKERS_ROOT,
    POPULAR: `${API_BASE}/sneakers/popular`,
    SEARCH: `${API_BASE}/sneakers/search`,
    FILTER: `${API_BASE}/sneakers/sneakers`,
    BY_SLUG: (slug: string) => `${SNEAKERS_ROOT}/${encodeURIComponent(slug)}`,
    REVIEWS: (slug: string) =>
      `${SNEAKERS_ROOT}/${encodeURIComponent(slug)}/reviews`,
    SLIDER: (slug: string) =>
      `${SNEAKERS_ROOT}/${encodeURIComponent(slug)}/slider`,
  },
  USER: {
    ROOT: `${API_BASE}/user`,
    CART: `/cart`,
    FAVORITES: `/favorites`,
  },
  ORDERS: {
    ROOT: `${ORDERS_ROOT}`,
    CREATE: `${API_BASE}/orders/create`,
    BY_ID: (id: string) => `${ORDERS_ROOT}/${encodeURIComponent(id)}`,
  },
  BLOGS: `${API_BASE}/blogs`,
  COLLECTIONS: `${API_BASE}/collections`,
  CONTENTS: {
    ROOT: `${API_BASE}/contents`,
    CATALOG: `${API_BASE}/contents/catalog-slider`,
    PRODUCT: `${API_BASE}/contents/product-slider`,
  },
  CORN: {
    ROOT: `${API_BASE}/corn`,
    CLEAN: `${API_BASE}/corn/clean`,
  },
} as const;

export const AUTH_META = {
  LOGIN: "/login",
  REGISTER: "/register",
  AFTER_LOGIN_REDIRECT: "/",
  FORGOT_PASSWORD: "/forgot-password",
  UPDATE_PASSWORD: "/update-password",
} as const;

/**
 * Основные публичные страницы (фронтенд)
 */

export const ADMIN_ROUTES = {
  ADMIN: "/admin",
} as const;

export const PUBLIC_ROUTES = {
  HOME: "/",
  ABOUT: "/about",
  CATALOG: "/catalog",
  BLOGS: {
    ROOT: "/blogs",
    BY_SLUG: (slug: string) => `/blogs/${slug}`,
  },
  ORDERS: {
    ROOT: "/orders",
    BY_SLUG: (draftOrderId: string) => `/orders/${draftOrderId}`,
  },
  SNEAKERS: {
    ROOT: "/sneakers",
    BY_SLUG: (slug: string) => `/sneakers/${slug}`,
  },
} as const;
