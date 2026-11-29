import { Link } from "@tanstack/react-router";
import { Shell } from "@/components/chrome";

export function NotFoundPage() {
  return (
    <main id="contenu" className="wrap py-24">
      <title>Page introuvable (404) | TAMUDA INJAD</title>
      <meta name="robots" content="noindex, follow" />
      <p className="eyebrow">Page introuvable</p>
      <h1 className="display mt-3 text-5xl text-navy">Cette adresse n’existe pas.</h1>
      <p className="mt-4 max-w-xl text-muted">
        Le lien est ancien ou incomplet. Les prestations confirmées sont regroupées dans les cinq services de TAMUDA
        INJAD.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/" className="btn btn-red">
          Accueil
        </Link>
        <Link to="/services" className="btn btn-line">
          Nos services
        </Link>
        <Link to="/contact" className="btn btn-line">
          Contact
        </Link>
      </div>
    </main>
  );
}

export function RootNotFoundPage() {
  return (
    <Shell>
      <NotFoundPage />
    </Shell>
  );
}
