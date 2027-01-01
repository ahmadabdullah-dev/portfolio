import { useCallback, useEffect, useState, type ReactNode } from "react";
import {
  getCookieConsent,
  setCookieConsent,
  syncOptionalConsentSideEffects,
  type CookieConsentValue,
} from "../../lib/cookieConsent";
import { CookieConsentContext } from "../../lib/cookieConsentContext";

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<CookieConsentValue | null>(() =>
    getCookieConsent(),
  );
  const [isBannerOpen, setIsBannerOpen] = useState<boolean>(
    () => getCookieConsent() === null,
  );

  useEffect(() => {
    syncOptionalConsentSideEffects(consent);
  }, [consent]);

  const acceptCookies = useCallback(() => {
    setCookieConsent("accepted");
    setConsent("accepted");
    setIsBannerOpen(false);
  }, []);

  const rejectCookies = useCallback(() => {
    setCookieConsent("rejected");
    setConsent("rejected");
    setIsBannerOpen(false);
  }, []);

  const openBanner = useCallback(() => {
    setIsBannerOpen(true);
  }, []);

  const closeBanner = useCallback(() => {
    if (consent !== null) {
      setIsBannerOpen(false);
    }
  }, [consent]);

  return (
    <CookieConsentContext.Provider
      value={{
        consent,
        isBannerOpen,
        acceptCookies,
        rejectCookies,
        openBanner,
        closeBanner,
      }}
    >
      {children}
    </CookieConsentContext.Provider>
  );
}
