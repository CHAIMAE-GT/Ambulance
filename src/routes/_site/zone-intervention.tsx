import { createFileRoute, Link } from "@tanstack/react-router";
import { CtaBand, JsonLd, MapBlock, SmartImg } from "@/components/blocks";
import { PhotoCarousel } from "@/components/gallery";
import { localizedPhotos, zoneGalleryFr } from "@/lib/gallery";
import { businessJsonLd, pageMeta, breadcrumbJsonLd, webPageJsonLd } from "@/lib/site";

export const Route = createFileRoute("/_site/zone-intervention")({
  head: () =>
    pageMeta(
      "Ambulance à Tétouan : localisation et zone | TAMUDA INJAD",
      "TAMUDA INJAD est établie avenue Hassan II, immeuble Mtalssi, n° 2, Riad Ouchak, à Tétouan. La carte et l’itinéraire. Les destinations hors ville sont confirmées à chaque demande.",
      "/zone-intervention",
      [],
      "/photos/tetouan-giratoire.jpg",
    ),
  component: Zone,
});

function Zone() {
  return (
    <main id="contenu">
      <JsonLd data={webPageJsonLd({ path: "/zone-intervention", name: "Ambulance à Tétouan : localisation et zone | TAMUDA INJAD", description: "TAMUDA INJAD est établie avenue Hassan II, immeuble Mtalssi, n° 2, Riad Ouchak, à Tétouan. La carte et l’itinéraire. Les destinations hors ville sont confirmées à chaque demande." })} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", url: "/" },
          { name: "Zone d'intervention", url: "/zone-intervention" },
        ])}
      />
      <JsonLd data={businessJsonLd()} />
      <header className="relative isolate overflow-hidden bg-navy text-white">
        <SmartImg
          src="/photos/kasbah.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-50"
          width={1280}
          height={960}
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-navy/65" />
        <div className="wrap relative py-20">
          <p className="eyebrow text-white before:bg-white">Zone d’intervention</p>
          <h1 className="display mt-3 max-w-3xl text-5xl md:text-6xl">Ambulance et accès à Tétouan.</h1>
          <p className="mt-5 max-w-2xl text-lg text-white/85">
            L’entreprise est installée à Tétouan. Cette page donne l’adresse officielle, la carte et la manière de
            demander un trajet dont le départ ou l’arrivée n’est pas dans la ville.
          </p>
        </div>
      </header>
      <section className="wrap py-16" aria-labelledby="acces">
        <h2 id="acces" className="sr-only">
          Localisation et accès
        </h2>
        <MapBlock />
      </section>
      <section className="bg-white">
        <div className="wrap grid gap-10 py-16 lg:grid-cols-2">
          <div>
            <h2 className="display text-4xl text-navy">Tétouan, point d’attache</h2>
            <p className="mt-4">
              Tétouan se trouve dans le nord du Maroc, entre le Rif et la Méditerranée. L’adresse de TAMUDA INJAD est
              avenue Hassan II, dans le secteur de Riad Ouchak. C’est de là que partent les demandes : transport
              sanitaire, transfert, accompagnement, intervention de nuit.
            </p>
            <p className="mt-3 text-muted">
              Les photographies de la médina, du palais et des remparts montrent la ville. Les vues aériennes plus bas
              montrent aussi le quartier et les locaux de l’entreprise, avec ses ambulances.
            </p>
          </div>
          <div>
            <h2 className="display text-4xl text-navy">Hors de la ville</h2>
            <p className="mt-4">
              Une destination plus lointaine peut être demandée. Elle n’est pas promise à l’avance. L’entreprise
              confirme, appel par appel, si le trajet est possible. Aucune liste de communes n’est donc affichée comme
              zone garantie.
            </p>
            <p className="mt-3">
              Pour préparer l’échange : les deux adresses complètes, la date, et un téléphone qui répond. Les accès
              étroits, fréquents dans la médina, se décrivent simplement — étage, marches, point de rendez-vous.
            </p>
          </div>
        </div>
      </section>
      <section className="wrap pb-8" aria-labelledby="communes">
        <h2 id="communes" className="display text-3xl text-navy">
          Autour de Tétouan
        </h2>
        <p className="mt-3 max-w-2xl text-muted">
          Trois pages décrivent la démarche de demande pour les trajets qui passent par les communes voisines. Elles
          décrivent la procédure, pas une zone garantie : la faisabilité de chaque trajet se confirme au téléphone.
        </p>
        <ul className="mt-5 grid gap-2 text-navy md:grid-cols-3">
          <li>
            <Link to="/ambulance-martil" className="font-semibold underline decoration-red underline-offset-4">
              Ambulance à Martil
            </Link>
          </li>
          <li>
            <Link to="/ambulance-mdiq" className="font-semibold underline decoration-red underline-offset-4">
              Ambulance à M'diq
            </Link>
          </li>
          <li>
            <Link to="/ambulance-fnideq" className="font-semibold underline decoration-red underline-offset-4">
              Ambulance à Fnideq
            </Link>
          </li>
        </ul>
      </section>
      <div className="wrap grid gap-4 py-12 md:grid-cols-3">
        <figure data-reveal>
          <SmartImg
            src="/photos/medina.jpg"
            alt="Ruelle de la médina de Tétouan"
            className="h-72 w-full rounded-2xl object-cover"
            width={1280}
            height={1707}
            loading="lazy"
            decoding="async"
          />
          <figcaption className="mt-2 text-xs text-muted">Médina de Tétouan. Photo illustrative.</figcaption>
        </figure>
        <figure data-reveal>
          <SmartImg
            src="/photos/ville.jpg"
            alt="Tétouan et le Rif"
            className="h-72 w-full rounded-2xl object-cover"
            width={1280}
            height={960}
            loading="lazy"
            decoding="async"
          />
          <figcaption className="mt-2 text-xs text-muted">La ville et les montagnes. Photo illustrative.</figcaption>
        </figure>
        <figure data-reveal>
          <SmartImg
            src="/photos/nuit.jpg"
            alt="Tétouan de nuit"
            className="h-72 w-full rounded-2xl object-cover"
            width={1280}
            height={960}
            loading="lazy"
            decoding="async"
          />
          <figcaption className="mt-2 text-xs text-muted">Tétouan la nuit. Photo illustrative.</figcaption>
        </figure>
      </div>
      <section className="wrap pb-16" aria-labelledby="galerie-zone">
        <p className="eyebrow">Vues aériennes</p>
        <h2 id="galerie-zone" className="display mt-3 max-w-2xl text-4xl text-navy">
          La ville et les locaux vus du ciel.
        </h2>
        <PhotoCarousel
          items={localizedPhotos(zoneGalleryFr, "fr")}
          lang="fr"
          label="Vues aériennes de la ville et des locaux TAMUDA INJAD"
        />
      </section>
      <CtaBand />
    </main>
  );
}
