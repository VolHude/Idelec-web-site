// Choix du visiteur sur les cookies (accepter / refuser).
// Le choix est gardé 6 mois dans le navigateur (recommandation CNIL),
// puis le bandeau est de nouveau proposé.
import { useSyncExternalStore } from "react";

export type CookieChoice = "accept" | "refuse";

const KEY = "idelec-cookies";
const MAX_AGE_MS = 1000 * 60 * 60 * 24 * 182; // ~6 mois
const CHANGE_EVENT = "idelec:cookies-change";
const OPEN_EVENT = "idelec:cookies-open";

export function getCookieChoice(): CookieChoice | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const { choice, at } = JSON.parse(raw) as { choice?: unknown; at?: unknown };
    if (choice !== "accept" && choice !== "refuse") return null;
    if (typeof at !== "number" || Date.now() - at > MAX_AGE_MS) return null;
    return choice;
  } catch {
    // Ancien format ou stockage indisponible : on redemande.
    return null;
  }
}

export function setCookieChoice(choice: CookieChoice) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ choice, at: Date.now() }));
  } catch {
    // Stockage bloqué : le choix vaut seulement pour cette page.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

// Rouvre le bandeau (lien « Gérer les cookies »).
export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onOpenCookieSettings(callback: () => void) {
  window.addEventListener(OPEN_EVENT, callback);
  return () => window.removeEventListener(OPEN_EVENT, callback);
}

function subscribe(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback); // choix fait dans un autre onglet
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function useCookieChoice(): CookieChoice | null {
  return useSyncExternalStore(subscribe, getCookieChoice, () => null);
}
