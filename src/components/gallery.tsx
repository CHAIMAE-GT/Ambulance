import { useCallback, useEffect, useRef, useState, type FocusEvent, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { SmartImg } from "@/components/blocks";
import type { LocalizedPhoto } from "@/lib/gallery";

/**
 * Carrousel de photos accessible, sans dépendance externe.
 *
 * - défilement natif (`scroll-snap`) : le geste tactile et le trackpad marchent
 *   seuls, les boutons et le clavier appellent `scrollIntoView` (donc RTL géré
 *   par le navigateur — aucun calcul de `scrollLeft`) ;
 * - lecteur d'écran : région nommée, chaque diapositive est un groupe « n sur N » ;
 * - clavier : flèches (inversées en arabe), Début, Fin ;
 * - défilement automatique : mis en pause au survol, au focus, hors écran, par
 *   le bouton Pause, et désactivé quand `prefers-reduced-motion: reduce` ;
 * - chargement paresseux et dimensions fixes (1600 × 900) : aucun décalage.
 */

const LABELS = {
  fr: {
    carousel: "carrousel",
    slide: "diapositive",
    previous: "Image précédente",
    next: "Image suivante",
    pause: "Mettre le défilement automatique en pause",
    play: "Reprendre le défilement automatique",
    goTo: (index: number, total: number) => `Afficher l’image ${index} sur ${total}`,
    slideOf: (index: number, total: number) => `${index} sur ${total}`,
  },
  ar: {
    carousel: "عارض صور",
    slide: "شريحة",
    previous: "الصورة السابقة",
    next: "الصورة التالية",
    pause: "إيقاف العرض التلقائي مؤقتًا",
    play: "استئناف العرض التلقائي",
    goTo: (index: number, total: number) => `عرض الصورة ${index} من ${total}`,
    slideOf: (index: number, total: number) => `${index} من ${total}`,
  },
} as const;

const ROTATION_MS = 6500;

export function PhotoCarousel({
  items,
  lang,
  label,
}: {
  items: LocalizedPhoto[];
  lang: "fr" | "ar";
  label: string;
}) {
  const t = LABELS[lang];
  const dir = lang === "ar" ? "rtl" : "ltr";
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLElement | null)[]>([]);
  const indexRef = useRef(0);
  const [index, setIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    indexRef.current = index;
  }, [index]);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries.some((entry) => entry.isIntersecting)),
      { threshold: 0.25 },
    );
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  const goTo = useCallback(
    (target: number) => {
      const total = items.length;
      if (total < 1) return;
      const next = ((target % total) + total) % total;
      const slide = slideRefs.current[next];
      if (slide) {
        slide.scrollIntoView({
          behavior: reducedMotion ? "auto" : "smooth",
          inline: "start",
          block: "nearest",
        });
      }
      setIndex(next);
    },
    [items.length, reducedMotion],
  );

  // Garde l'index aligné quand l'utilisateur fait défiler au doigt ou au trackpad.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const trackRect = track.getBoundingClientRect();
        const trackCenter = (trackRect.left + trackRect.right) / 2;
        let best = 0;
        let bestDistance = Number.POSITIVE_INFINITY;
        slideRefs.current.forEach((slide, i) => {
          if (!slide) return;
          const rect = slide.getBoundingClientRect();
          const distance = Math.abs((rect.left + rect.right) / 2 - trackCenter);
          if (distance < bestDistance) {
            bestDistance = distance;
            best = i;
          }
        });
        setIndex(best);
      });
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const rotating = !reducedMotion && !userPaused && !hovered && !focused && inView && items.length > 1;

  useEffect(() => {
    if (!rotating) return;
    const id = window.setInterval(() => {
      goTo(indexRef.current + 1);
    }, ROTATION_MS);
    return () => window.clearInterval(id);
  }, [rotating, goTo]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(dir === "rtl" ? indexRef.current - 1 : indexRef.current + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(dir === "rtl" ? indexRef.current + 1 : indexRef.current - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      goTo(0);
    } else if (event.key === "End") {
      event.preventDefault();
      goTo(items.length - 1);
    }
  };

  const onBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
  };

  if (items.length === 0) return null;

  const PreviousIcon = dir === "rtl" ? ChevronRight : ChevronLeft;
  const NextIcon = dir === "rtl" ? ChevronLeft : ChevronRight;
  const controlClass =
    "inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line bg-white text-navy transition hover:border-navy hover:text-red";

  return (
    <div
      role="region"
      aria-roledescription={t.carousel}
      aria-label={label}
      dir={dir}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={onBlur}
      className="mt-8"
    >
      <div className="overflow-hidden rounded-2xl border border-line bg-white">
        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-live={rotating ? "off" : "polite"}
        >
          {items.map((item, i) => (
            <figure
              key={item.src}
              ref={(node) => {
                slideRefs.current[i] = node;
              }}
              role="group"
              aria-roledescription={t.slide}
              aria-label={t.slideOf(i + 1, items.length)}
              className="w-full shrink-0 snap-start"
            >
              <div className="aspect-video w-full overflow-hidden bg-navy/10">
                <SmartImg
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </figure>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <p className="min-h-10 max-w-2xl text-sm leading-relaxed text-muted">{items[index]?.caption}</p>
        <div className="flex items-center gap-2">
          <button type="button" className={controlClass} onClick={() => goTo(index - 1)} aria-label={t.previous}>
            <PreviousIcon className="size-4" aria-hidden />
          </button>
          <span className="min-w-10 text-center text-xs font-semibold tabular-nums text-navy" aria-hidden>
            {index + 1}/{items.length}
          </span>
          <button type="button" className={controlClass} onClick={() => goTo(index + 1)} aria-label={t.next}>
            <NextIcon className="size-4" aria-hidden />
          </button>
          {items.length > 1 && !reducedMotion ? (
            <button
              type="button"
              className={controlClass}
              onClick={() => setUserPaused((value) => !value)}
              aria-label={userPaused ? t.play : t.pause}
              aria-pressed={userPaused}
            >
              {userPaused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
            </button>
          ) : null}
        </div>
      </div>

      {items.length > 1 ? (
        <div className="mt-2 flex flex-wrap items-center">
          {items.map((item, i) => (
            <button
              key={item.src}
              type="button"
              onClick={() => goTo(i)}
              aria-label={t.goTo(i + 1, items.length)}
              aria-current={i === index ? "true" : undefined}
              className="inline-flex min-h-11 min-w-8 items-center justify-center"
            >
              <span
                aria-hidden
                className={`block size-2.5 rounded-full transition ${i === index ? "bg-red" : "bg-line"}`}
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
