"use client";

import { FC, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { NAV_HREFS, isExternalNavHref } from "./constants";
import { LangSwitch } from "./LangSwitch";
import { WHATSAPP_HREF, WHATSAPP_PHONE } from "@/lib/constants";
import { useLanguage } from "@/lib/i18n/LanguageContext";

function WhatsAppPill({ onClick }: { onClick?: () => void }) {
  return (
    <a
      href={WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-[13.5px] font-bold tabular-nums text-[#06281a] transition-colors duration-300 hover:bg-[#1ebe5d]"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 shrink-0 fill-current">
        <path d="M20.5 3.5A11 11 0 0 0 2.1 17.2L1 23l6-1.6A11 11 0 0 0 20.5 3.5Zm-8.5 17a9.1 9.1 0 0 1-4.6-1.3l-.3-.2-3.5.9.9-3.4-.2-.3A9.1 9.1 0 1 1 12 20.5Zm5-6.8c-.3-.1-1.6-.8-1.8-.9s-.4-.1-.6.1-.7.9-.8 1-.3.2-.6.1a7.4 7.4 0 0 1-2.2-1.4 8.2 8.2 0 0 1-1.5-1.9c-.2-.3 0-.4.1-.6l.4-.5.2-.3a.5.5 0 0 0 0-.5c0-.1-.6-1.4-.8-1.9s-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4 15 15 0 0 0 1.5.6 3.6 3.6 0 0 0 1.7.1 2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.3-.2-.6-.3Z" />
      </svg>
      {WHATSAPP_PHONE}
    </a>
  );
}

export const Header: FC = () => {
  const [isMenuOpen, setMenuOpen] = useState(false);
  const { t } = useLanguage();
  const navLinks = NAV_HREFS.map((href, i) => ({ href, label: t.nav.links[i] }));

  useEffect(() => {
    if (!isMenuOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full bg-linear-to-b from-background/60 via-background/25 to-transparent">
      <div className="flex items-center gap-3 px-5 py-4 lg:gap-6 lg:px-12 lg:py-6">
        <div className="flex items-center">
          <Link
            href="/"
            className="block cursor-pointer"
          >
            <Image
              src="/snegurochka-white.svg"
              alt="Снегурочка Москва"
              width={1178}
              height={440}
              unoptimized
              priority
              className="h-12 w-auto lg:h-14"
            />
          </Link>
        </div>

        <nav className="hidden min-w-0 flex-1 items-center justify-center gap-x-5 gap-y-1 lg:flex xl:gap-x-7">
          {navLinks.map((link) =>
            isExternalNavHref(link.href) ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer text-[12.5px] font-semibold text-foreground/80 transition-colors duration-300 hover:text-accent-light"
              >
                {link.label}
              </a>
            ) : (
              <a
                key={link.label}
                href={link.href}
                className="cursor-pointer text-[12.5px] font-semibold text-foreground/80 transition-colors duration-300 hover:text-accent-light"
              >
                {link.label}
              </a>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <LangSwitch />
          <WhatsAppPill />
          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer rounded-full bg-linear-to-br from-accent-light to-accent px-7 py-3 text-[13.5px] font-bold text-ink transition-colors duration-300 hover:from-accent hover:to-accent-dark"
          >
            {t.nav.cta}
          </a>
        </div>

        <button
          type="button"
          aria-label={isMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
          aria-expanded={isMenuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          className="relative z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-foreground/25 bg-background/40 text-foreground transition-colors duration-300 hover:border-accent-light/60 hover:bg-background/70 hover:text-accent-light lg:hidden"
        >
          {isMenuOpen ? (
            <X size={18} strokeWidth={1.8} />
          ) : (
            <Menu size={18} strokeWidth={1.8} />
          )}
        </button>
      </div>

      <div
        className={`fixed inset-0 z-40 flex flex-col items-center justify-center gap-3 bg-background/92 backdrop-blur-xl transition-opacity duration-400 ease-out lg:hidden ${
          isMenuOpen
            ? "opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <button
          type="button"
          aria-label={t.nav.closeMenu}
          onClick={() => setMenuOpen(false)}
          className="absolute top-5 right-5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-foreground/25 bg-background/40 text-foreground transition-colors duration-300 hover:border-accent-light/60 hover:bg-background/70 hover:text-accent-light"
        >
          <X size={20} strokeWidth={1.8} />
        </button>

        {navLinks.map((link) =>
          isExternalNavHref(link.href) ? (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="cursor-pointer py-2 text-2xl font-semibold text-foreground/85 transition-colors duration-300 hover:text-accent-light"
            >
              {link.label}
            </a>
          ) : (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="cursor-pointer py-2 text-2xl font-semibold text-foreground/85 transition-colors duration-300 hover:text-accent-light"
            >
              {link.label}
            </a>
          ),
        )}
        <WhatsAppPill onClick={() => setMenuOpen(false)} />
        <div className="mt-3.5">
          <LangSwitch />
        </div>
        <a
          href={WHATSAPP_HREF}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setMenuOpen(false)}
          className="mt-3.5 cursor-pointer rounded-full bg-linear-to-br from-accent-light to-accent px-8 py-3.5 text-[13.5px] font-bold text-ink transition-colors duration-300 hover:from-accent hover:to-accent-dark"
        >
          {t.nav.cta}
        </a>
      </div>
    </header>
  );
};
