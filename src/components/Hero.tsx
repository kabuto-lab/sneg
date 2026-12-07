"use client";

import { SeoH1 } from "@/components/tenant-sites/shared/SeoHeading";
import {
  FC,
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { SeoNextImage as Image } from "@/components/tenant-sites/shared/SeoImageClient";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { HERO_PHOTOS, HERO_PHOTO_PRESS, HERO_VIDEOS } from "./constants";
import { Sparkles } from "./Sparkles";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const SNOWFLAKES = Array.from({ length: 34 }, (_, i) => ({
  left: (i * 2.97) % 100,
  top: -((i * 23) % 100),
  size: 3 + (i % 4),
  peak: (0.5 + (i % 4) * 0.12).toFixed(2),
  duration: 7 + (i % 6) * 1.8,
  delay: i * 0.28,
}));

const PHOTO_INTERVAL_MS = 6000;
const TRANSITION_MS = 1200;

const HERO_BLURS = [
  "data:image/jpeg;base64,/9j/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAKABADASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAABAEC/8QAJRAAAgECAwkBAAAAAAAAAAAAAQIDAAQhMmEREhMUMUFxgYOx/8QAFQEBAQAAAAAAAAAAAAAAAAAAAgP/xAAXEQADAQAAAAAAAAAAAAAAAAAAAQJB/9oADAMBAAIRAxEAPwAto8k68u7FI4GCqQcDoR3Otbv4omeK2Y8Iyjbly+fYoNl1+h/BUtyZLti5LEb2bGhpaZTR/9k=",
  "data:image/jpeg;base64,/9j/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAKABADASIAAhEBAxEB/8QAFwAAAwEAAAAAAAAAAAAAAAAAAQIDBf/EAB8QAQEAAQQCAwAAAAAAAAAAAAECEQADBCExcRIiwf/EABUBAQEAAAAAAAAAAAAAAAAAAAID/8QAFxEBAAMAAAAAAAAAAAAAAAAAABEhQf/aAAwDAQACEQMRAD8AwtmKOyXC9VjrOr8j5Rdb0UsrhehM/mk491JJNINX4fWjdLx93Kv1PL60NWin/9k=",
  "data:image/jpeg;base64,/9j/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAKABADASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAwT/xAAjEAACAQIEBwAAAAAAAAAAAAABAgMAEQQFEiEUIjJBUWGB/8QAFAEBAAAAAAAAAAAAAAAAAAAAA//EABcRAQADAAAAAAAAAAAAAAAAAAARIkH/2gAMAwEAAhEDEQA/ABy6WCSUq0oAIuobYEAb/abGCE4dbFS2tTpBvov2qXCInFxcq9Pj1T5mqoCEUKCqE2Ft70emir//2Q==",
];

type HeroSlide =
  | { kind: "video"; src: string; poster: string; key: string }
  | { kind: "image"; src: string; blur: string; key: string };

const keptVideo = HERO_VIDEOS[1];
const DESKTOP_QUERY = "(min-width: 768px)";
const TRIPTYCH_HOLD_MS = 5200;

function useIsDesktop() {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(DESKTOP_QUERY);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia(DESKTOP_QUERY).matches,
    () => false,
  );
}

const SLIDES: HeroSlide[] = [
  { kind: "image", src: HERO_PHOTOS[0], blur: HERO_BLURS[0], key: "img-0" },
  {
    kind: "video",
    src: keptVideo.src,
    poster: keptVideo.poster,
    key: "vid-1222",
  },
  { kind: "image", src: HERO_PHOTOS[1], blur: HERO_BLURS[1], key: "img-1" },
  { kind: "image", src: HERO_PHOTOS[2], blur: HERO_BLURS[2], key: "img-2" },
];

function HeroArrows({ onPrev, onNext }: { onPrev: () => void; onNext: () => void }) {
  const buttonClass =
    "flex size-11 cursor-pointer items-center justify-center border-0 bg-transparent text-foreground/80 transition-colors duration-300 hover:text-accent-light";
  return (
    <div
      className="absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 items-center gap-4"
      role="group"
      aria-label="Слайды"
    >
      <button type="button" aria-label="Предыдущий слайд" onClick={onPrev} className={buttonClass}>
        <ChevronLeft size={28} strokeWidth={1.6} />
      </button>
      <button type="button" aria-label="Следующий слайд" onClick={onNext} className={buttonClass}>
        <ChevronRight size={28} strokeWidth={1.6} />
      </button>
    </div>
  );
}

function DesktopStage({ live }: { live: boolean }) {
  const [beat, setBeat] = useState<0 | 1>(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!live || beat !== 0) return;
    const id = window.setTimeout(() => setBeat(1), TRIPTYCH_HOLD_MS);
    return () => window.clearTimeout(id);
  }, [live, beat]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (!live || beat !== 1) {
      el.pause();
      return;
    }
    el.currentTime = 0;
    const play = el.play();
    if (play && typeof play.catch === "function") play.catch(() => {});
  }, [live, beat]);

  return (
    <div className="absolute inset-0 hidden md:block">
      <div
        className={`absolute inset-0 flex gap-0.5 transition-opacity duration-1000 ease-out motion-reduce:transition-none ${
          beat === 1 ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        {HERO_PHOTOS.map((src) => (
          <div key={src} className="relative h-full min-w-0 flex-1">
            <Image
              src={src}
              alt=""
              fill
              sizes="33vw"
              quality={92}
              priority
              className="object-cover object-center"
            />
          </div>
        ))}
      </div>
      <video
        ref={videoRef}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-out motion-reduce:transition-none ${
          beat === 1 ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        src={keptVideo.src}
        poster={keptVideo.poster}
        muted
        playsInline
        loop
        preload={live ? "auto" : "none"}
      />
      <HeroArrows
        onPrev={() => setBeat((beat) => (beat === 0 ? 1 : 0))}
        onNext={() => setBeat((beat) => (beat === 0 ? 1 : 0))}
      />
    </div>
  );
}

export const Hero: FC = () => {
  const { t } = useLanguage();
  const desktop = useIsDesktop();
  const [current, setCurrent] = useState(0);
  const [incomingIndex, setIncomingIndex] = useState<number | null>(null);
  const [isTransitioning, setTransitioning] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [photoPressed, setPhotoPressed] = useState(false);

  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const currentRef = useRef(0);
  const videoReadyRef = useRef(false);
  const pendingIndexRef = useRef<number | null>(null);
  const isTransitioningRef = useRef(false);
  const photoPressedRef = useRef(false);
  currentRef.current = current;
  videoReadyRef.current = videoReady;
  isTransitioningRef.current = isTransitioning;
  photoPressedRef.current = photoPressed;

  const releasePhotoPress = useCallback(() => {
    if (!photoPressedRef.current) return;
    photoPressedRef.current = false;
    setPhotoPressed(false);
  }, []);

  const pressPhoto = useCallback((event: ReactPointerEvent<HTMLButtonElement>) => {
    if (SLIDES[currentRef.current]?.kind !== "image") return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    photoPressedRef.current = true;
    setPhotoPressed(true);
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      /* ignore */
    }
  }, []);

  const goToRaw = useCallback((index: number) => {
    if (index === currentRef.current || isTransitioningRef.current) return;
    const incoming = slideRefs.current[index];
    const outgoing = slideRefs.current[currentRef.current];

    if (incoming && outgoing) {
      setTransitioning(true);
      isTransitioningRef.current = true;
      setIncomingIndex(index);

      incoming.style.transition = "none";
      incoming.style.clipPath = "circle(0% at 92% 88%)";
      incoming.getBoundingClientRect();
      incoming.style.transition = "";

      requestAnimationFrame(() => {
        incoming.style.clipPath = "circle(150% at 92% 88%)";
      });

      window.setTimeout(() => {
        setCurrent(index);
        setIncomingIndex(null);
        setTransitioning(false);
        isTransitioningRef.current = false;
      }, TRANSITION_MS);
    } else {
      setCurrent(index);
    }
  }, []);

  const goTo = useCallback((index: number) => {
    const slide = SLIDES[index];
    if (slide?.kind === "video" && !videoReadyRef.current) {
      pendingIndexRef.current = index;
      return;
    }
    if (pendingIndexRef.current === index) pendingIndexRef.current = null;
    goToRaw(index);
  }, [goToRaw]);

  const markVideoReady = useCallback(() => {
    if (videoReadyRef.current) return;
    videoReadyRef.current = true;
    setVideoReady(true);
    if (pendingIndexRef.current != null) {
      const index = pendingIndexRef.current;
      pendingIndexRef.current = null;
      goToRaw(index);
    }
  }, [goToRaw]);

  useEffect(() => {
    if (desktop || SLIDES[current]?.kind === "video" || photoPressed) return;
    const id = window.setTimeout(() => {
      goTo((current + 1) % SLIDES.length);
    }, PHOTO_INTERVAL_MS);
    return () => window.clearTimeout(id);
  }, [desktop, current, goTo, photoPressed]);

  useEffect(() => {
    if (SLIDES[current]?.kind === "video") releasePhotoPress();
  }, [current, releasePhotoPress]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (!desktop && SLIDES[current]?.kind === "video") {
      el.currentTime = 0;
      const play = el.play();
      if (play && typeof play.catch === "function") play.catch(() => {});
    } else {
      el.pause();
    }
  }, [desktop, current]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (el.readyState >= HTMLMediaElement.HAVE_ENOUGH_DATA) markVideoReady();
    else el.load();
  }, [markVideoReady]);

  return (
    <div className="relative h-dvh min-h-[100dvh] w-full overflow-hidden bg-background">
      <DesktopStage live={desktop} />
      <div className="md:hidden absolute inset-0">
        {SLIDES.map((slide, i) => (
          <div
            key={slide.key}
            ref={(el) => {
              slideRefs.current[i] = el;
            }}
            className="absolute inset-0 [clip-path:circle(150%_at_92%_88%)] transition-[clip-path] duration-1150 ease-[cubic-bezier(0.65,0,0.35,1)]"
            style={{
              zIndex: incomingIndex === i ? 3 : current === i ? 2 : 1,
              visibility:
                slide.kind === "video" || current === i || incomingIndex === i
                  ? "visible"
                  : "hidden",
            }}
            aria-hidden={current !== i && incomingIndex !== i}
          >
            {slide.kind === "video" ? (
              <video
                ref={videoRef}
                className="absolute inset-0 h-full w-full object-cover"
                src={slide.src}
                poster={slide.poster}
                muted
                playsInline
                preload="auto"
                onCanPlayThrough={markVideoReady}
                onLoadedData={(e) => {
                  if (e.currentTarget.readyState >= HTMLMediaElement.HAVE_ENOUGH_DATA) {
                    markVideoReady();
                  }
                }}
                onEnded={() => goToRaw((i + 1) % SLIDES.length)}
              />
            ) : (
              <>
                <Image
                  src={slide.src}
                  alt=""
                  fill
                  sizes="100vw"
                  quality={92}
                  className="object-cover object-[center_18%]"
                  priority={i === 0}
                  placeholder="blur"
                  blurDataURL={slide.blur}
                />
                <div
                  className={`absolute inset-0 transition-opacity duration-200 ease-out ${
                    photoPressed && current === i
                      ? "opacity-100"
                      : "pointer-events-none opacity-0"
                  }`}
                  aria-hidden
                >
                  <Image
                    src={HERO_PHOTO_PRESS.mobile}
                    alt=""
                    fill
                    sizes="100vw"
                    quality={92}
                    className="object-cover object-center md:hidden"
                    priority={i === 0}
                  />
                  <Image
                    src={HERO_PHOTO_PRESS.desktop}
                    alt=""
                    fill
                    sizes="100vw"
                    quality={92}
                    className="hidden object-cover object-[center_18%] md:block"
                    priority={i === 0}
                  />
                </div>
                <button
                  type="button"
                  aria-label="Показать альтернативное фото"
                  className="absolute inset-0 z-5 cursor-pointer border-0 bg-transparent p-0"
                  style={{ touchAction: "manipulation" }}
                  onPointerDown={pressPhoto}
                  onPointerUp={releasePhotoPress}
                  onPointerCancel={releasePhotoPress}
                  onPointerLeave={releasePhotoPress}
                  onContextMenu={(e) => e.preventDefault()}
                />
              </>
            )}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(600px 400px at 75% 40%, rgba(201,195,255,.14), transparent 70%)",
              }}
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(0deg, rgba(10,9,20,.88) 0%, rgba(10,9,20,.25) 42%, rgba(10,9,20,.12) 100%)",
              }}
            />
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-0">
        {SNOWFLAKES.map((flake, i) => (
          <span
            key={i}
            className="absolute z-4 rounded-full bg-foreground animate-[fall_linear_infinite]"
            style={
              {
                left: `${flake.left}%`,
                top: flake.top,
                width: flake.size,
                height: flake.size,
                animationDuration: `${flake.duration}s`,
                animationDelay: `${flake.delay}s`,
                "--peak": flake.peak,
              } as CSSProperties
            }
          />
        ))}
      </div>

      <Sparkles count={16} />

      <div
        className="absolute inset-x-0 bottom-0 z-20 px-5 pt-24 pb-28 md:px-12 md:pb-32"
        style={{
          background:
            "linear-gradient(0deg, rgba(10,9,20,.92) 0%, rgba(10,9,20,.55) 55%, transparent 100%)",
        }}
      >
        <p className="mb-1.5 text-center text-[13px] text-[rgba(236,233,247,.55)] md:text-[14px]">
          {t.lottery.eyebrow}
        </p>
        <SeoH1
          primary
          className="font-display mb-2.5 text-center text-[28px] font-bold text-foreground md:text-[40px]"
        >
          {t.lottery.heading}
        </SeoH1>
        <p className="text-center text-[13px] text-[rgba(236,233,247,.5)] md:text-[15px]">
          {t.lottery.subheading}
        </p>
        <div className="mt-5 flex justify-center md:mt-6">
          <a
            href="#certificates"
            aria-label="К марафону подарков"
            className="inline-flex cursor-pointer items-center justify-center rounded-full border border-foreground/20 bg-background/30 p-2.5 text-foreground/70 transition-colors duration-300 hover:border-accent-light/50 hover:bg-background/55 hover:text-accent-light"
          >
            <ChevronDown
              size={22}
              strokeWidth={1.8}
              className="animate-[hero-chevron_1.8s_ease-in-out_infinite]"
            />
          </a>
        </div>
      </div>

      <div className="md:hidden">
        <HeroArrows
          onPrev={() => goTo((current - 1 + SLIDES.length) % SLIDES.length)}
          onNext={() => goTo((current + 1) % SLIDES.length)}
        />
      </div>
    </div>
  );
};
