import { useEffect, useState } from "react";
import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import { company, hasArVersion, services } from "@/lib/site";
import { arLabels, companyAr, servicesAr } from "@/lib/content-ar";
import { WhatsAppLink, SmartImg } from "@/components/blocks";
import { AnalyticsConsent, CookiePrefsButton } from "@/components/analytics-consent";

const links = [
  { to: "/", label: "Accueil" },
  { to: "/a-propos", label: "À propos" },
  { to: "/zone-intervention", label: "Zone d'intervention" },
  { to: "/avis", label: "Avis" },
  { to: "/blog", label: "Blog" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
] as const;

function isActive(path: string, to: string) {
  if (to === "/") return path === "/";
  return path === to || path.startsWith(to + "/");
}

export function EmergencyBar() {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const ar = path === "/ar" || path.startsWith("/ar/");
  if (ar) {
    return (
      <div className="bg-navy text-white">
        <div className="wrap flex flex-wrap items-center gap-x-4 gap-y-1 py-2 text-sm">
          <p>
            <strong>حالة طارئة تهدد الحياة؟</strong> اتصل بالرقم{" "}
            <a className="font-semibold underline decoration-white/40 underline-offset-2" href="tel:15">
              15
            </a>{" "}
            {arLabels.civil} {arLabels.or}{" "}
            <a className="font-semibold underline decoration-white/40 underline-offset-2" href="tel:141">
              141
            </a>{" "}
            {arLabels.samu}. {arLabels.notPublic}
          </p>
        </div>
      </div>
    );
  }
  return (
    <div className="bg-navy text-white">
      <div className="wrap flex flex-wrap items-center gap-x-4 gap-y-1 py-2 text-sm">
        <p>
          <strong>Urgence vitale ?</strong> Appelez le{" "}
          <a className="font-semibold underline decoration-white/40 underline-offset-2" href="tel:15">
            15
          </a>{" "}
          (Protection civile) ou le{" "}
          <a className="font-semibold underline decoration-white/40 underline-offset-2" href="tel:141">
            141
          </a>{" "}
          (SAMU). TAMUDA INJAD n’est pas un service public d’urgence.
        </p>
      </div>
    </div>
  );
}

export function SiteHeader() {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const ar = path === "/ar" || path.startsWith("/ar/");
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const serviceActive = ar ? path.startsWith("/ar/services") : path.startsWith("/services");
  const serviceList = ar ? servicesAr : services;
  const serviceTo = ar ? "/ar/services/$slug" : "/services/$slug";

  // Sélecteur de langue : uniquement quand la contrepartie existe réellement.
  const counterpart = ar ? path.slice(3) || "/" : path;
  const otherLangPath = ar ? counterpart : `/ar${path === "/" ? "" : path}`;
  const showSwitch = ar ? true : hasArVersion(path);

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [path]);

  const navLinkClass = (active: boolean) =>
    `rounded-full px-3 py-2 text-sm font-semibold ${active ? "text-red" : "text-navy hover:text-red"}`;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="wrap flex items-center gap-4 py-2.5">
        <Link to={ar ? "/ar" : "/"} className="shrink-0" aria-label={ar ? arLabels.ariaLogo : "TAMUDA INJAD, accueil"}>
          <SmartImg src="/images/logo.png" alt="Logo TAMUDA INJAD" className="h-14 w-auto" width={120} height={106} />
        </Link>
        <nav className="ml-auto hidden items-center gap-1 lg:flex" aria-label={ar ? "التنقل الرئيسي" : "Navigation principale"}>
          <Link to={ar ? "/ar" : "/"} className={navLinkClass(isActive(path, ar ? "/ar" : "/"))}>
            {ar ? arLabels.home : "Accueil"}
          </Link>
          <Link
            to={ar ? "/ar/a-propos" : "/a-propos"}
            className={navLinkClass(isActive(path, ar ? "/ar/a-propos" : "/a-propos"))}
          >
            {ar ? arLabels.about : "À propos"}
          </Link>
          <div className="group relative">
            <Link
              to={ar ? "/ar/services" : "/services"}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-semibold ${serviceActive ? "text-red" : "text-navy hover:text-red"}`}
            >
              {ar ? arLabels.services : "Nos services"}
              <ChevronDown className="size-4" aria-hidden />
            </Link>
            <div className="invisible absolute left-0 top-full z-20 min-w-72 pt-2 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <ul className="card overflow-hidden p-2">
                {serviceList.map((service) => (
                  <li key={service.slug}>
                    <Link
                      to={serviceTo}
                      params={{ slug: service.slug }}
                      className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-navy hover:bg-paper"
                    >
                      {service.nav}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {ar ? (
            <>
              <Link to="/ar/avis" className={navLinkClass(isActive(path, "/ar/avis"))}>
                {arLabels.reviews}
              </Link>
              <Link to="/ar/blog" className={navLinkClass(isActive(path, "/ar/blog"))}>
                {arLabels.blog}
              </Link>
              <Link to="/ar/faq" className={navLinkClass(isActive(path, "/ar/faq"))}>
                {arLabels.faq}
              </Link>
              <Link to="/ar/contact" className={navLinkClass(isActive(path, "/ar/contact"))}>
                {arLabels.contact}
              </Link>
            </>
          ) : (
            links.slice(2).map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={navLinkClass(isActive(path, link.to))}
              >
                {link.label}
              </Link>
            ))
          )}
          {showSwitch ? (
            <Link
              to={otherLangPath as never}
              className="rounded-full border border-line px-3 py-2 text-sm font-semibold text-navy hover:text-red"
              aria-label={ar ? "Version française" : "النسخة العربية"}
            >
              {ar ? arLabels.langSwitch : "العربية"}
            </Link>
          ) : null}
          {!ar ? <WhatsAppLink className="btn btn-line magnetic ml-2" /> : null}
          <a href={`tel:${company.phones[0].tel}`} className="btn btn-red magnetic ml-2" data-magnetic>
            <Phone className="size-4" aria-hidden />
            {ar ? arLabels.call : "Appeler"}
          </a>
        </nav>
        <button
          type="button"
          className="ml-auto inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line text-navy lg:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
          <span className="sr-only">{open ? (ar ? arLabels.closeMenu : "Fermer le menu") : ar ? arLabels.openMenu : "Ouvrir le menu"}</span>
        </button>
      </div>
      {open ? (
        <nav id="menu-mobile" className="border-t border-line bg-white lg:hidden" aria-label={ar ? "قائمة الهاتف" : "Navigation mobile"}>
          <div className="wrap flex flex-col py-3">
            <Link to={ar ? "/ar" : "/"} className="min-h-11 py-2 font-semibold text-navy">
              {ar ? arLabels.home : "Accueil"}
            </Link>
            <Link to={ar ? "/ar/a-propos" : "/a-propos"} className="min-h-11 py-2 font-semibold text-navy">
              {ar ? arLabels.about : "À propos"}
            </Link>
            <button
              type="button"
              className="flex min-h-11 items-center justify-between py-2 text-left font-semibold text-navy"
              aria-expanded={servicesOpen}
              onClick={() => setServicesOpen((value) => !value)}
            >
              {ar ? arLabels.services : "Nos services"}
              <ChevronDown className={`size-4 transition ${servicesOpen ? "rotate-180" : ""}`} aria-hidden />
            </button>
            {servicesOpen ? (
              <div className="mb-2 border-l-2 border-red pl-3">
                <Link to={ar ? "/ar/services" : "/services"} className="block min-h-11 py-2 text-navy">
                  {ar ? arLabels.allServices : "Toutes les prestations"}
                </Link>
                {serviceList.map((service) => (
                  <Link
                    key={service.slug}
                    to={serviceTo}
                    params={{ slug: service.slug }}
                    className="block min-h-11 py-2 text-navy"
                  >
                    {service.nav}
                  </Link>
                ))}
              </div>
            ) : null}
            {ar ? (
              <>
                <Link to="/ar/avis" className="min-h-11 py-2 font-semibold text-navy">
                  {arLabels.reviews}
                </Link>
                <Link to="/ar/blog" className="min-h-11 py-2 font-semibold text-navy">
                  {arLabels.blog}
                </Link>
                <Link to="/ar/faq" className="min-h-11 py-2 font-semibold text-navy">
                  {arLabels.faq}
                </Link>
                <Link to="/ar/contact" className="min-h-11 py-2 font-semibold text-navy">
                  {arLabels.contact}
                </Link>
                <Link to="/" className="min-h-11 py-2 font-semibold text-navy">
                  FR — {arLabels.langSwitch}
                </Link>
              </>
            ) : (
              <>
                <Link to="/avis" className="min-h-11 py-2 font-semibold text-navy">
                  Avis
                </Link>
                <Link to="/blog" className="min-h-11 py-2 font-semibold text-navy">
                  Blog
                </Link>
                <Link to="/zone-intervention" className="min-h-11 py-2 font-semibold text-navy">
                  Zone d'intervention
                </Link>
                <Link to="/faq" className="min-h-11 py-2 font-semibold text-navy">
                  FAQ
                </Link>
                <Link to="/contact" className="min-h-11 py-2 font-semibold text-navy">
                  Contact
                </Link>
                {showSwitch ? (
                  <Link to={otherLangPath as never} className="min-h-11 py-2 font-semibold text-navy">
                    العربية
                  </Link>
                ) : null}
              </>
            )}
          </div>
        </nav>
      ) : null}
    </header>
  );
}

export function SiteFooter() {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const ar = path === "/ar" || path.startsWith("/ar/");
  return (
    <footer className="bg-navy text-white">
      <div className="wrap grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="inline-block rounded-2xl bg-white p-3">
            <SmartImg src="/images/logo.png" alt="Logo TAMUDA INJAD" className="h-20 w-auto" width={160} height={142} />
          </div>
          <p className="mt-4 max-w-sm text-sm text-white/80">
            {ar
              ? arLabels.footerBlurb
              : "Transport sanitaire à Tétouan. Photographies de l’entreprise (locaux, véhicules, équipe, matériel) et illustrations de la ville et d’habitacles types issues de Wikimedia Commons."}
          </p>
        </div>
        <div className="md:col-span-3">
          <h2 className="text-sm font-semibold tracking-wide text-white/70">{ar ? arLabels.footerServices : "Services"}</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {(ar ? servicesAr : services).map((service) => (
              <li key={service.slug}>
                <Link
                  to={ar ? "/ar/services/$slug" : "/services/$slug"}
                  params={{ slug: service.slug }}
                  className="text-white hover:text-white/70"
                >
                  {service.nav}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <h2 className="text-sm font-semibold tracking-wide text-white/70">{ar ? arLabels.footerSite : "Le site"}</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {ar ? (
              <>
                <li>
                  <Link to="/ar" className="hover:text-white/70">
                    {arLabels.home}
                  </Link>
                </li>
                <li>
                  <Link to="/ar/a-propos" className="hover:text-white/70">
                    {arLabels.about}
                  </Link>
                </li>
                <li>
                  <Link to="/ar/services" className="hover:text-white/70">
                    {arLabels.services}
                  </Link>
                </li>
                <li>
                  <Link to="/ar/avis" className="hover:text-white/70">
                    {arLabels.reviews}
                  </Link>
                </li>
                <li>
                  <Link to="/ar/blog" className="hover:text-white/70">
                    {arLabels.blog}
                  </Link>
                </li>
                <li>
                  <Link to="/ar/faq" className="hover:text-white/70">
                    {arLabels.faq}
                  </Link>
                </li>
                <li>
                  <Link to="/ar/contact" className="hover:text-white/70">
                    {arLabels.contact}
                  </Link>
                </li>
                <li>
                  <Link to="/mentions-legales" className="hover:text-white/70">
                    {arLabels.legal}
                  </Link>
                </li>
                <li>
                  <Link to="/politique-confidentialite" className="hover:text-white/70">
                    {arLabels.privacy}
                  </Link>
                </li>
                <li className="text-xs leading-5 text-white/60">
                  الصفحتان القانونيتان متوفّرتان بالفرنسية فقط حاليًا.
                </li>
                <li>
                  <Link to="/" className="hover:text-white/70">
                    FR
                  </Link>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link to="/a-propos" className="hover:text-white/70">
                    À propos
                  </Link>
                </li>
                <li>
                  <Link to="/avis" className="hover:text-white/70">
                    Avis clients
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="hover:text-white/70">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link to="/zone-intervention" className="hover:text-white/70">
                    Zone d'intervention
                  </Link>
                </li>
                <li>
                  <Link to="/ambulance-martil" className="hover:text-white/70">
                    Ambulance à Martil
                  </Link>
                </li>
                <li>
                  <Link to="/ambulance-mdiq" className="hover:text-white/70">
                    Ambulance à M'diq
                  </Link>
                </li>
                <li>
                  <Link to="/ambulance-fnideq" className="hover:text-white/70">
                    Ambulance à Fnideq
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="hover:text-white/70">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-white/70">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link to="/mentions-legales" className="hover:text-white/70">
                    Mentions légales
                  </Link>
                </li>
                <li>
                  <Link to="/politique-confidentialite" className="hover:text-white/70">
                    Confidentialité
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
        <div className="md:col-span-3">
          <h2 className="text-sm font-semibold tracking-wide text-white/70">{ar ? arLabels.footerContact : "Contact"}</h2>
          <address className="mt-3 space-y-2 text-sm not-italic">
            <p>
              {ar ? (
                <>
                  {company.nameAr} <span dir="ltr">({company.name})</span>
                </>
              ) : (
                <>
                  {company.name} <span lang="ar" dir="rtl">({company.nameAr})</span>
                </>
              )}
              <br />
              {ar ? companyAr.street : company.street}
              <br />
              {ar ? `${companyAr.city}، ${companyAr.country}` : `${company.city}, ${company.country}`}
            </p>
            {company.phones.map((phone) => (
              <p key={phone.tel}>
                <a className="font-semibold hover:text-white/70" href={`tel:${phone.tel}`}>
                  {phone.display}
                </a>
              </p>
            ))}
            <p>
              <a className="hover:text-white/70" href={`mailto:${company.email}`}>
                {company.email}
              </a>
            </p>
          </address>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-wrap items-center justify-between gap-3 py-4 text-xs text-white/70">
          <p>
            © {new Date().getFullYear()} TAMUDA INJAD. {ar ? arLabels.rights : "Tous droits réservés."}
          </p>
          <p>
            {ar
              ? arLabels.photosCredit
              : "Photographies de l’entreprise et illustrations de Tétouan : crédits dans les mentions légales."}
          </p>
          <CookiePrefsButton lang={ar ? "ar" : "fr"} />
        </div>
      </div>
    </footer>
  );
}

export function CallBar() {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const ar = path === "/ar" || path.startsWith("/ar/");
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
      <div className="flex gap-2">
        <a href={`tel:${company.phones[0].tel}`} className="btn btn-red min-w-0 flex-1">
          <Phone className="size-4" aria-hidden />
          {ar ? arLabels.call : "Appeler"} {company.phones[0].display}
        </a>
        <WhatsAppLink className="btn btn-line min-w-0 flex-1" />
      </div>
    </div>
  );
}

export function MotionLayer() {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const pending = useRouterState({ select: (state) => state.status === "pending" });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }, [path]);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    document.documentElement.classList.add("has-cursor");
    const ring = document.createElement("div");
    const dot = document.createElement("div");
    ring.className = "cursor-ring";
    dot.className = "cursor-dot";
    document.body.append(ring, dot);

    let x = 0;
    let y = 0;
    let rx = 0;
    let ry = 0;
    let frame = 0;

    const move = (event: MouseEvent) => {
      x = event.clientX;
      y = event.clientY;
      const target = event.target as HTMLElement | null;
      const clickable = target?.closest("a, button, summary, input, textarea, select, label");
      ring.classList.toggle("on-link", Boolean(clickable));
    };

    const loop = () => {
      rx += (x - rx) * 0.22;
      ry += (y - ry) * 0.22;
      ring.style.transform = `translate(${rx - 17}px, ${ry - 17}px)`;
      dot.style.transform = `translate(${x - 3}px, ${y - 3}px)`;
      frame = requestAnimationFrame(loop);
    };

    const magnet = (event: MouseEvent) => {
      const button = (event.currentTarget as HTMLElement);
      const rect = button.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      button.style.transform = `translate(${dx * 0.12}px, ${dy * 0.18}px)`;
    };
    const reset = (event: MouseEvent) => {
      (event.currentTarget as HTMLElement).style.transform = "";
    };

    const bindMagnetic = () => {
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((node) => {
        node.addEventListener("mousemove", magnet);
        node.addEventListener("mouseleave", reset);
      });
    };

    window.addEventListener("mousemove", move);
    bindMagnetic();
    frame = requestAnimationFrame(loop);
    const observer = new MutationObserver(bindMagnetic);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.documentElement.classList.remove("has-cursor");
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", move);
      observer.disconnect();
      ring.remove();
      dot.remove();
    };
  }, [path]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    nodes.forEach((node) => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) node.classList.add("in");
      else node.classList.add("wait");
    });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.remove("wait");
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.16 },
    );
    nodes.forEach((node) => io.observe(node));
    return () => io.disconnect();
  }, [path]);

  useEffect(() => {
    const photo = document.querySelector<HTMLElement>("[data-parallax]");
    if (!photo) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || window.matchMedia("(max-width: 768px)").matches) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 280) * 0.18;
        photo.style.setProperty("--parallax", `${y}px`);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [path]);

  return <div className={pending ? "load-bar on" : "load-bar"} aria-hidden />;
}

export function Shell({ children }: { children: React.ReactNode }) {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const ar = path === "/ar" || path.startsWith("/ar/");
  return (
    <>
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-navy focus:px-4 focus:py-2 focus:text-white"
      >
        {ar ? arLabels.skip : "Aller au contenu"}
      </a>
      <EmergencyBar />
      <SiteHeader />
      <MotionLayer />
      <div className="page-enter pb-24 lg:pb-0">{children}</div>
      <SiteFooter />
      <CallBar />
      <AnalyticsConsent lang={ar ? "ar" : "fr"} />
    </>
  );
}

export function ArLayout() {
  return (
    <div dir="rtl" lang="ar">
      <Outlet />
    </div>
  );
}
