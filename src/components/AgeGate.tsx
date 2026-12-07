"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const KEY = "snegurochki_age_ok";

/**
 * 18+ entry gate. SSR-safe: null until mount, then localStorage once.
 * Body scroll locked while visible. Decline → google.com.
 */
export function AgeGate() {
  const { t } = useLanguage();
  const [show, setShow] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      setShow(window.localStorage.getItem(KEY) !== "1");
    } catch {
      setShow(true);
    }
  }, []);

  useEffect(() => {
    if (show !== true) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [show]);

  if (show !== true) return null;

  const accept = () => {
    try {
      window.localStorage.setItem(KEY, "1");
    } catch {
      /* private mode — hide for session */
    }
    setShow(false);
  };

  const decline = () => {
    window.location.href = "https://www.google.com/";
  };

  return (
    <div className="sneg-agegate" role="dialog" aria-modal="true" aria-labelledby="sneg-agegate-title">
      <div className="sneg-agegate__box">
        <div className="sneg-agegate__mark">
          18<span>+</span>
        </div>
        <h2 className="sneg-agegate__title" id="sneg-agegate-title">
          {t.ageGate.title}
        </h2>
        <p className="sneg-agegate__text">{t.ageGate.text}</p>
        <div className="sneg-agegate__btns">
          <button type="button" className="sneg-agegate__yes" onClick={accept}>
            {t.ageGate.yes}
          </button>
          <button type="button" className="sneg-agegate__no" onClick={decline}>
            {t.ageGate.no}
          </button>
        </div>
        <div className="sneg-agegate__note">{t.ageGate.note}</div>
      </div>
    </div>
  );
}
