import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  disableAnalytics,
  getMeasurementId,
  installConversionTracking,
  loadAnalytics,
  openConsentBanner,
  OPEN_CONSENT_EVENT,
  readConsent,
  writeConsent,
  type AnalyticsConsent,
} from "@/lib/analytics";

const COPY = {
  fr: {
    title: "Mesure d’audience",
    text: "Avec votre accord, Google Analytics 4 mesure les pages consultées pour améliorer le site. Aucune donnée n’est envoyée à Google avant que vous ayez accepté, et rien n’est utilisé pour vous profiler.",
    accept: "Accepter",
    refuse: "Refuser",
    manage: "Gérer les cookies",
    more: "Politique de confidentialité",
  },
  ar: {
    title: "قياس الزيارات",
    text: "بموافقتكم، تقيس Google Analytics 4 الصفحات المُشاهَدة لتحسين الموقع. لا تُرسل أي بيانات إلى Google قبل موافقتكم، ولا يُستعمل شيء لإنشاء ملف تعريف عنكم.",
    accept: "قبول",
    refuse: "رفض",
    manage: "إدارة ملفات تعريف الارتباط",
    more: "سياسة الخصوصية (بالفرنسية)",
  },
} as const;

export function AnalyticsConsent({ lang }: { lang: "fr" | "ar" }) {
  const [visible, setVisible] = useState(false);
  const id = getMeasurementId();

  useEffect(() => {
    if (!id) return;
    installConversionTracking();
    const stored = readConsent(window.localStorage);
    setVisible(stored === null);
    if (stored === "granted") loadAnalytics(id);

    const reopen = () => setVisible(true);
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, [id]);

  if (!id || !visible) return null;

  const copy = COPY[lang];
  const decide = (value: AnalyticsConsent) => {
    writeConsent(value, window.localStorage);
    setVisible(false);
    if (value === "granted") loadAnalytics(id);
    else disableAnalytics(id);
  };

  return (
    <div
      role="dialog"
      aria-label={copy.title}
      aria-live="polite"
      className="fixed inset-x-0 bottom-0 z-[70] px-3 pb-20 pt-4 sm:px-6 sm:pb-6"
    >
      <div className="card mx-auto flex max-w-3xl flex-col gap-3 p-5 shadow-lg md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <p className="text-sm font-semibold text-navy">{copy.title}</p>
          <p className="mt-1 text-sm text-muted">{copy.text}</p>
          <p className="mt-2 text-xs">
            <Link to="/politique-confidentialite" className="underline decoration-red underline-offset-4">
              {copy.more}
            </Link>
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button type="button" className="btn btn-line" onClick={() => decide("denied")}>
            {copy.refuse}
          </button>
          <button type="button" className="btn btn-red" onClick={() => decide("granted")}>
            {copy.accept}
          </button>
        </div>
      </div>
    </div>
  );
}

/** Lien discret du pied de page pour revoir son choix. */
export function CookiePrefsButton({ lang }: { lang: "fr" | "ar" }) {
  const id = getMeasurementId();
  if (!id) return null;
  return (
    <button type="button" onClick={openConsentBanner} className="underline underline-offset-4 hover:text-white">
      {COPY[lang].manage}
    </button>
  );
}
