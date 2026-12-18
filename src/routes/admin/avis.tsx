import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Stars } from "@/components/reviews";
import { getReviewAdminState, loginReviewAdmin, moderateReview, deleteReview } from "@/lib/reviews-fns";
import { formatReviewDate, type ModeratedReview, type ReviewStatus } from "@/lib/reviews";

export const Route = createFileRoute("/admin/avis")({
  head: () => ({
    meta: [
      { title: "Modération des avis | TAMUDA INJAD" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminAvisPage,
});

type State = { authenticated: boolean; configured: boolean; reviews: ModeratedReview[] };

const STATUS_LABELS: Record<ReviewStatus, string> = {
  pending: "En attente",
  approved: "Approuvé",
  rejected: "Refusé",
  flagged: "Signalé",
};

function AdminAvisPage() {
  const [state, setState] = useState<State | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [filter, setFilter] = useState<ReviewStatus | "all">("pending");
  const [session, setSession] = useState<string | null>(null);

  async function refresh(current: string | null = session) {
    const next = await getReviewAdminState({ data: current });
    setState(next);
  }

  useEffect(() => {
    const stored = window.sessionStorage.getItem("tamuda_avis_session");
    setSession(stored);
    void refresh(stored);
    // Une seule fois au montage : `refresh` lit la session passée en argument.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // La référence au formulaire est prise AVANT l'await : après l'appel,
    // `event.currentTarget` est déjà null et ne peut plus être réinitialisé.
    const form = event.currentTarget;
    const password = String(new FormData(form).get("password") ?? "");
    setBusy(true);
    setError(null);
    const result = await loginReviewAdmin({ data: password });
    setBusy(false);
    if (!result.ok) {
      setError(
        result.code === "admin_not_configured"
          ? "Le jeton d’administration n’est pas configuré sur ce déploiement (REVIEWS_ADMIN_TOKEN)."
          : result.code === "rate_limited"
            ? "Trop de tentatives. Réessayez dans quelques instants."
            : "Mot de passe refusé.",
      );
      return;
    }
    form.reset();
    const next = result.session ?? null;
    window.sessionStorage.setItem("tamuda_avis_session", next ?? "");
    setSession(next);
    await refresh(next);
  }

  async function act(id: string, status: ReviewStatus) {
    setBusy(true);
    await moderateReview({ data: { session: session ?? "", id, status } });
    await refresh();
    setBusy(false);
  }

  async function remove(id: string) {
    if (!window.confirm("Supprimer définitivement cet avis ?")) return;
    setBusy(true);
    await deleteReview({ data: { session: session ?? "", id } });
    await refresh();
    setBusy(false);
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <header className="mb-8">
        <p className="eyebrow">Administration</p>
        <h1 className="display mt-2 text-4xl text-navy">Modération des avis</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Seuls les avis approuvés sont visibles sur le site. Cette page n’est pas indexée et n’est accessible
          qu’avec le jeton d’administration.
        </p>
      </header>

      {!state ? (
        <p className="text-muted">Chargement…</p>
      ) : !state.authenticated ? (
        <form onSubmit={handleLogin} className="card max-w-md p-6">
          <label htmlFor="password" className="text-sm font-semibold text-navy">
            Jeton d’administration
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className="mt-1 w-full rounded-xl border border-line px-3 py-2"
          />
          {error ? (
            <p className="mt-3 text-sm text-red" role="alert">
              {error}
            </p>
          ) : null}
          {!state.configured ? (
            <p className="mt-3 text-xs text-muted">
              Aucun jeton n’est configuré : définir la variable d’environnement REVIEWS_ADMIN_TOKEN (24 caractères
              minimum) sur le déploiement.
            </p>
          ) : null}
          <button type="submit" className="btn btn-red mt-4" disabled={busy}>
            {busy ? "Connexion…" : "Se connecter"}
          </button>
        </form>
      ) : (
        <>
          <div className="mb-4 flex flex-wrap items-center gap-2">
            {(["pending", "approved", "rejected", "flagged", "all"] as const).map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setFilter(value)}
                className={`rounded-full border px-3 py-1.5 text-sm font-semibold ${
                  filter === value ? "border-navy bg-navy text-white" : "border-line text-navy"
                }`}
              >
                {value === "all" ? "Tous" : STATUS_LABELS[value]}
              </button>
            ))}
            <button
              type="button"
              className="ml-auto text-sm text-muted underline"
              onClick={async () => {
                window.sessionStorage.removeItem("tamuda_avis_session");
                setSession(null);
                await refresh(null);
              }}
            >
              Se déconnecter
            </button>
          </div>

          {state.reviews.filter((review) => filter === "all" || review.status === filter).length === 0 ? (
            <p className="card p-6 text-muted">Aucun avis dans cette catégorie.</p>
          ) : (
            <ul className="grid gap-4">
              {state.reviews
                .filter((review) => filter === "all" || review.status === filter)
                .map((review) => (
                  <li key={review.id} className="card p-5">
                    <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
                      <Stars rating={review.rating} />
                      <span className="font-semibold text-navy">{review.displayName}</span>
                      <span>{review.lang.toUpperCase()}</span>
                      <span>{formatReviewDate(review.createdAt, "fr")}</span>
                      <span className="rounded-full bg-paper px-2 py-0.5">{STATUS_LABELS[review.status]}</span>
                      {!review.showName ? <span>nom masqué</span> : null}
                    </div>
                    <p className="mt-3 whitespace-pre-line text-navy">{review.comment}</p>
                    {review.service ? <p className="mt-2 text-xs text-muted">Service : {review.service}</p> : null}
                    {review.moderationNote ? (
                      <p className="mt-2 text-xs text-muted">Note interne : {review.moderationNote}</p>
                    ) : null}
                    <div className="mt-4 flex flex-wrap gap-2">
                      <button
                        type="button"
                        className="btn btn-red"
                        disabled={busy || review.status === "approved"}
                        onClick={() => act(review.id, "approved")}
                      >
                        Approuver
                      </button>
                      <button
                        type="button"
                        className="btn btn-line"
                        disabled={busy || review.status === "rejected"}
                        onClick={() => act(review.id, "rejected")}
                      >
                        Refuser
                      </button>
                      <button
                        type="button"
                        className="btn btn-line"
                        disabled={busy || review.status === "flagged"}
                        onClick={() => act(review.id, "flagged")}
                      >
                        Signaler
                      </button>
                      <button
                        type="button"
                        className="btn btn-line"
                        disabled={busy || review.status === "pending"}
                        onClick={() => act(review.id, "pending")}
                      >
                        Remettre en attente
                      </button>
                      <button
                        type="button"
                        className="ml-auto text-sm text-red underline"
                        disabled={busy}
                        onClick={() => remove(review.id)}
                      >
                        Supprimer
                      </button>
                    </div>
                  </li>
                ))}
            </ul>
          )}
        </>
      )}
    </main>
  );
}
