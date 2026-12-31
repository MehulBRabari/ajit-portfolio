import axios from "axios";

const BASE_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:3000/api";

const api = axios.create({
  baseURL: BASE_URL,
  // The free Render backend can take ~30–50s to wake up from sleep.
  timeout: 70000,
  headers: {
    "Content-Type": "application/json",
  },
});

let woken = false;

/**
 * Fire-and-forget request to the health endpoint so a sleeping backend starts
 * booting while the visitor is still typing their message.
 */
export const wakeBackend = () => {
  if (woken) return;
  woken = true;
  fetch(`${BASE_URL}/health`, { method: "GET", mode: "cors" }).catch(() => {
    woken = false;
  });
};

export default api;
