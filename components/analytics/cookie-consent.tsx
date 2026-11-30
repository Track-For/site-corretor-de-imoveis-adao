"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { CONSENT_STORAGE_KEY } from "./google-tag-manager";

type Choice = "granted" | "denied";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

// Guarda a escolha da visita atual quando o navegador bloqueia o localStorage.
let memoryChoice: Choice | null = null;

function readChoice(): Choice | null {
  if (memoryChoice) return memoryChoice;
  try {
    const value = localStorage.getItem(CONSENT_STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

function applyChoice(choice: Choice) {
  memoryChoice = choice;
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // Sem armazenamento: a escolha vale só para esta visita.
  }
  window.dataLayer = window.dataLayer || [];
  const gtag =
    window.gtag ||
    function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments as unknown as Record<string, unknown>);
    };
  gtag("consent", "update", {
    ad_storage: choice,
    ad_user_data: choice,
    ad_personalization: choice,
    analytics_storage: choice,
  });
  window.dataLayer.push({ event: "consent_update", consent: choice });
}

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

// No servidor o aviso não aparece; no navegador, só se ainda não houver escolha.
const getSnapshot = () => readChoice() === null;
const getServerSnapshot = () => false;

export function CookieConsent() {
  const open = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (!open) return null;

  const choose = (choice: Choice) => {
    applyChoice(choice);
    listeners.forEach((listener) => listener());
  };

  return (
    <div className="cookie-consent" role="dialog" aria-live="polite" aria-label="Aviso de cookies">
      <p>
        Usamos cookies para medir as visitas e melhorar os anúncios. Você pode aceitar ou recusar.{" "}
        <Link href="/privacidade">Política de privacidade</Link>
      </p>
      <div className="cookie-consent__actions">
        <button type="button" className="button button--secondary" onClick={() => choose("denied")}>
          Recusar
        </button>
        <button type="button" className="button button--primary" onClick={() => choose("granted")}>
          Aceitar
        </button>
      </div>
    </div>
  );
}
