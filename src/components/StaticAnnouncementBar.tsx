"use client";

import { useLayoutEffect, useRef } from "react";
import styles from "./StaticAnnouncementBar.module.css";

const ART = "/announcement/new-year-decor.png";
const SHOWS_FROM = "2026-12-01";
const SHOWS_UNTIL = "2026-12-31";

function moscowDate(now = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Moscow",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const part = (name: string) => parts.find((value) => value.type === name)?.value ?? "";
  return `${part("year")}-${part("month")}-${part("day")}`;
}

/** Static copy of the salon announcement bar. No CRM request. */
export function StaticAnnouncementBar() {
  const barRef = useRef<HTMLElement>(null);
  const today = moscowDate();
  const visible = today >= SHOWS_FROM && today <= SHOWS_UNTIL;

  useLayoutEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    const root = document.documentElement;
    const adjusted = new Map<HTMLElement, { value: string; priority: string; owned: string; baseTop: string }>();

    const update = () => {
      const rect = bar.getBoundingClientRect();
      const offset = `${Math.max(0, Math.ceil(Math.min(rect.height, rect.bottom)))}px`;
      root.style.setProperty("--sneg-announcement-offset", offset);
      const headers = Array.from(document.querySelectorAll<HTMLElement>("header")).filter((el) => {
        const css = getComputedStyle(el);
        const top = Number.parseFloat(css.top);
        const box = el.getBoundingClientRect();
        return css.position === "fixed" && Number.isFinite(top) && top >= 0 && top <= 160 && box.width > window.innerWidth * 0.55;
      });
      for (const [el, saved] of adjusted) {
        if (headers.includes(el)) continue;
        if (el.style.getPropertyValue("top") === saved.owned) {
          if (saved.value) el.style.setProperty("top", saved.value, saved.priority);
          else el.style.removeProperty("top");
        }
        adjusted.delete(el);
      }
      for (const el of headers) {
        let saved = adjusted.get(el);
        if (!saved || el.style.getPropertyValue("top") !== saved.owned) {
          saved = {
            value: el.style.getPropertyValue("top"),
            priority: el.style.getPropertyPriority("top"),
            owned: "",
            baseTop: getComputedStyle(el).top,
          };
          adjusted.set(el, saved);
        }
        const nextTop = `calc(${saved.baseTop} + var(--sneg-announcement-offset, 0px))`;
        saved.owned = nextTop;
        el.style.setProperty("top", nextTop, "important");
      }
    };

    update();
    const resize = new ResizeObserver(update);
    resize.observe(bar);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      root.style.removeProperty("--sneg-announcement-offset");
      for (const [el, saved] of adjusted) {
        if (el.style.getPropertyValue("top") !== saved.owned) continue;
        if (saved.value) el.style.setProperty("top", saved.value, saved.priority);
        else el.style.removeProperty("top");
      }
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <section ref={barRef} className={styles.bar} aria-label="Объявление сайта">
      <span className={styles.sparkles} aria-hidden="true" />
      <span className={styles.decor} aria-hidden="true">
        <svg className={styles.ornamentsTop} width="100%" aria-hidden="true">
          <defs>
            <pattern id="sneg-ny-top" patternUnits="userSpaceOnUse" width={620 * 1.3} height={38 * 1.3}>
              <svg width={620 * 1.3} height={38 * 1.3} viewBox="275 135 1620 100" preserveAspectRatio="xMidYMid meet">
                <image href={ART} width={2172} height={724} />
              </svg>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#sneg-ny-top)" />
        </svg>
        <svg className={styles.cornerTopLeft} viewBox="0 135 285 215" preserveAspectRatio="xMinYMin meet" aria-hidden="true">
          <image href={ART} width={2172} height={724} />
        </svg>
        <svg className={styles.cornerBottomRight} viewBox="1720 320 452 310" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">
          <image href={ART} width={2172} height={724} />
        </svg>
      </span>
      <div className={styles.inner}>
        <p className={styles.text}>Два визита = подарок</p>
        <a className={styles.cta} href="https://t.me/WE2COME_bot" target="_blank" rel="noopener noreferrer">
          Получить
        </a>
      </div>
    </section>
  );
}
