import type { LangCode } from "@/lib/i18n/translations";

export const LANGS: { code: LangCode; label: string }[] = [
  { code: "ru", label: "RU" },
  { code: "en", label: "EN" },
  { code: "cn", label: "中" },
];

export const NAV_HREFS = [
  "https://5massage.com/",
  "/#lounge",
  "/#vip",
];

export function isExternalNavHref(href: string): boolean {
  return /^https?:\/\//i.test(href);
}

export const VACANCIES_HREF = "/vacancies";

export const SALON_PHOTOS = [
  [
    "/salons/soho/a1.avif",
    "/salons/soho/a2.avif",
    "/salons/soho/1.avif",
    "/salons/soho/2.avif",
    "/salons/soho/3.avif",
    "/salons/soho/4.avif",
    "/salons/soho/5.avif",
    "/salons/soho/6.avif",
  ],
  [
    "/salons/barbie/a1.avif",
    "/salons/barbie/a2.avif",
    "/salons/barbie/1.avif",
    "/salons/barbie/2.avif",
    "/salons/barbie/3.avif",
    "/salons/barbie/4.avif",
    "/salons/barbie/5.avif",
    "/salons/barbie/6.avif",
  ],
  [
    "/salons/imperium/a1.avif",
    "/salons/imperium/a2.avif",
    "/salons/imperium/a3.avif",
    "/salons/imperium/1.webp",
    "/salons/imperium/2.webp",
    "/salons/imperium/3.webp",
    "/salons/imperium/4.webp",
    "/salons/imperium/5.webp",
    "/salons/imperium/6.webp",
  ],
  [
    "/salons/vanilia/a1.avif",
    "/salons/vanilia/a2.avif",
    "/salons/vanilia/1.avif",
    "/salons/vanilia/2.avif",
    "/salons/vanilia/3.avif",
    "/salons/vanilia/4.avif",
    "/salons/vanilia/5.avif",
    "/salons/vanilia/6.avif",
  ],
  [
    "/salons/nebesa/a1.avif",
    "/salons/nebesa/a2.avif",
    "/salons/nebesa/1.avif",
    "/salons/nebesa/2.avif",
    "/salons/nebesa/3.avif",
    "/salons/nebesa/4.avif",
    "/salons/nebesa/5.avif",
    "/salons/nebesa/6.avif",
  ],
];

export const OFFER_PHOTOS = [
  { photo: "/vip/image_2025-11-20_17-22-24.avif", vip: false },
  { photo: "/vip/image_2025-11-20_17-22-25.avif", vip: true },
];

/** Hero videos — H.264 High / yuv420p / +faststart / no audio (universal autoplay). */
export const HERO_VIDEOS = [
  { src: "/hero/intro-9509.mp4", poster: "/hero/intro-9509-poster.jpg" },
  { src: "/hero/intro-1222.mp4", poster: "/hero/intro-1222-poster.jpg" },
  { src: "/hero/intro-1696.mp4", poster: "/hero/intro-1696-poster.jpg" },
] as const;

export const HERO_PHOTOS = [
  "/hero/magnific_cpyQKsa0eP.webp",
  "/hero/magnific_cpyuy520eP.webp",
  "/hero/magnific_huWSJrCvqL.webp",
];

/** Press/touch reveal over hero photos (desktop 16×9 + mobile 9×16). */
export const HERO_PHOTO_PRESS = {
  desktop: "/hero/magnific_xShnl2tjfW-16x9.webp",
  mobile: "/hero/magnific_xShnl2tjfW-9x16.webp",
} as const;

export const GIFT_PHOTOS = [
  "/lottery/lottery-img-1.webp",
  "/lottery/lottery-img-2.webp",
];

export const ADDON_PHOTOS = [
  "/additionally/3bd8d7e8-3b5a-4964-984a-e14f18ef73f4.avif",
  "/additionally/2.avif",
  "/additionally/1618313714_27-p-krasivo-finskaya-banya-v-finlyandii-foto-36.avif",
  "/additionally/scale_1200.avif",
];

export const ADDON_PRICES = ["3 000 ₽", "5 000 ₽", "5 500 ₽", "7 000 ₽"];

export type { LangCode };
