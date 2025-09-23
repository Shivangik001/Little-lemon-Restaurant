// src/api.js
export function fetchAPI(date) {
  // If the external script is present, use it
  if (typeof window !== "undefined" && typeof window.fetchAPI === "function") {
    return window.fetchAPI(date);
  }
  // Fallback: deterministic times (useful for dev & tests)
  return ["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"];
}

export function submitAPI(formData) {
  if (typeof window !== "undefined" && typeof window.submitAPI === "function") {
    return window.submitAPI(formData);
  }
  // Fallback — pretend successful submission
  return true;
}
