export type CookieConsentValue = "accepted" | "rejected";

export const COOKIE_CONSENT_NAME = "cookie_consent";
const COOKIE_CONSENT_MAX_AGE_SECONDS = 180 * 24 * 60 * 60; // 180 days

export interface OptionalScriptDefinition {
  id: string;
  src: string;
  async?: boolean;
  defer?: boolean;
  cookieNames?: string[];
  onStop?: () => void;
}
export const OPTIONAL_SCRIPTS: OptionalScriptDefinition[] = [];

export const OPTIONAL_COOKIE_NAMES: string[] = Array.from(
  new Set(OPTIONAL_SCRIPTS.flatMap((script) => script.cookieNames ?? [])),
);

export function getCookieConsent(): CookieConsentValue | null {
  if (typeof document === "undefined") return null;

  const prefix = `${COOKIE_CONSENT_NAME}=`;
  const cookies = document.cookie ? document.cookie.split("; ") : [];
  for (const entry of cookies) {
    if (entry.startsWith(prefix)) {
      const value = decodeURIComponent(entry.slice(prefix.length));
      if (value === "accepted" || value === "rejected") {
        return value;
      }
      return null;
    }
  }
  return null;
}

export function setCookieConsent(value: CookieConsentValue): void {
  if (typeof document === "undefined") return;

  const parts = [
    `${COOKIE_CONSENT_NAME}=${encodeURIComponent(value)}`,
    `Max-Age=${COOKIE_CONSENT_MAX_AGE_SECONDS}`,
    "Path=/",
    "SameSite=Lax",
  ];

  if (typeof window !== "undefined" && window.location.protocol === "https:") {
    parts.push("Secure");
  }

  document.cookie = parts.join("; ");
}

export function deleteCookie(name: string): void {
  if (typeof document === "undefined") return;

  const secureFlag =
    typeof window !== "undefined" && window.location.protocol === "https:"
      ? "; Secure"
      : "";

  document.cookie = `${encodeURIComponent(name)}=; Max-Age=0; Path=/; SameSite=Lax${secureFlag}`;

  if (typeof window !== "undefined" && window.location.hostname) {
    const host = window.location.hostname;
    document.cookie = `${encodeURIComponent(name)}=; Max-Age=0; Path=/; Domain=${host}; SameSite=Lax${secureFlag}`;
    const dotHost = host.startsWith(".") ? host : `.${host}`;
    document.cookie = `${encodeURIComponent(name)}=; Max-Age=0; Path=/; Domain=${dotHost}; SameSite=Lax${secureFlag}`;
  }
}

export function loadOptionalScripts(): void {
  if (typeof document === "undefined") return;

  for (const def of OPTIONAL_SCRIPTS) {
    const selector = `script[data-optional-consent-id="${def.id}"]`;
    if (document.querySelector(selector)) continue;

    const script = document.createElement("script");
    script.src = def.src;
    script.async = def.async ?? true;
    script.defer = def.defer ?? false;
    script.dataset.optionalConsentId = def.id;
    document.head.appendChild(script);
  }
}

export function stopOptionalScriptsAndDeleteCookies(): void {
  if (typeof document !== "undefined") {
    for (const def of OPTIONAL_SCRIPTS) {
      const existing = document.querySelectorAll(
        `script[data-optional-consent-id="${def.id}"]`,
      );
      existing.forEach((el) => el.remove());
      def.onStop?.();
    }
  }

  for (const cookieName of OPTIONAL_COOKIE_NAMES) {
    deleteCookie(cookieName);
  }
}

export function syncOptionalConsentSideEffects(
  consent: CookieConsentValue | null,
): void {
  if (consent === "accepted") {
    loadOptionalScripts();
  } else {
    stopOptionalScriptsAndDeleteCookies();
  }
}
