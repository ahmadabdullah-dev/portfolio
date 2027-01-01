import { createContext } from "react";
import type { CookieConsentValue } from "./cookieConsent";

export type CookieConsentContextValue = {
  consent: CookieConsentValue | null;
  isBannerOpen: boolean;
  acceptCookies: () => void;
  rejectCookies: () => void;
  openBanner: () => void;
  closeBanner: () => void;
};

export const CookieConsentContext =
  createContext<CookieConsentContextValue | null>(null);
