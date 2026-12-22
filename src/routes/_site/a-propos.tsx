import { createFileRoute, Link } from "@tanstack/react-router";
import { CtaBand, JsonLd, Phones, SmartImg } from "@/components/blocks";
import { PhotoCarousel } from "@/components/gallery";
import { aboutGalleryFr, equipmentGalleryFr, localizedPhotos } from "@/lib/gallery";
import { businessJsonLd, company, pageMeta, services, breadcrumbJsonLd, webPageJsonLd } from "@/lib/site";

export const Route = createFileRoute("/_site/a-propos")({
  head: () =>
    pageMeta(
      "À propos de TAMUDA INJAD (تمودة إنجاد) | Ambulance à Tétouan",
      "TAMUDA INJAD (تمودة إنجاد), entreprise privée indépendante de transport sanitaire à Tétouan. Cinq prestations, trois téléphones, un e-mail.",
      "/a-propos",
      [],
      "/photos/agence-vue-aerienne.jpg",
    ),
  component: About,
});

function About() {
  return (
    <main id="contenu">
      <JsonLd data={webPageJsonLd({ path: "/a-propos", type: "AboutPage", name: "À propos de TAMUDA INJAD (تمودة إنجاد) | Ambulance à Tétouan", description: "TAMUDA INJAD (تمودة إنجاد), entreprise privée indépendante de transport sanitaire à Tétouan. Cinq prestations, trois téléphones, un e-mail." })} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", url: "/" },
          { name: "À propos", url: "/a-propos" },
        ])}
      />
      <JsonLd data={businessJsonLd()} />
      <header className="bg-white">
        <div className="wrap grid items-center gap-10 py-16 lg:grid-cols-2">
          <div>
            <p className="eyebrow">À propos</p>
            <h1 className="display mt-3 text-5xl text-navy md:text-6xl">Une entreprise de transport sanitaire, à Tétouan.</h1>
            <p className="mt-5 text-lg text-ink">
              TAMUDA INJAD (en arabe&nbsp;: <span lang="ar" dir="rtl">تمودة إنجاد</span>) est une entreprise privée de
              transport sanitaire et de service ambulancier établie à Tétouan, avenue Hassan II, immeuble Mtalssi,
              n° 2, quartier Riad Ouchak. Elle annonce cinq prestations&nbsp;: transport sanitaire, intervention
              24h/24 – 7j/7, accompagnement médical, transfert hospitalier, urgences et secours.
            </p>
            <p className="mt-4 text-lg text-ink">
              Elle est indépendante et n’est liée ni aux secours publics (15, 141), ni aux contrats d’assistance
              médicale proposés par des banques ou des assureurs sous le nom «&nbsp;Injad&nbsp;», ni au site
              archéologique ou à la zone de Tamuda.
            </p>
          </div>
          <SmartImg
            src="/photos/agence-tamuda.jpg"
            alt="Devanture des locaux de TAMUDA INJAD à Tétouan, avec l’enseigne de l’entreprise et des membres de l’équipe."
            width={1365}
            height={768}
            className="aspect-video w-full rounded-2xl object-cover"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
        </div>
      </header>
      <section className="wrap grid gap-12 py-16 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <h2 className="display text-4xl text-navy">Ce que l’on peut affirmer</h2>
          <p>
            Le nom, l’adresse, trois numéros de téléphone, une adresse e-mail et cinq intitulés de prestations. C’est le
            périmètre vérifié. Le reste — prix, délais, agréments, matériel embarqué, effectifs — n’est pas publié,
            faute d’avoir été communiqué.
          </p>
          <p>
            D’anciennes pages présentaient sept services, des villes desservies et des avis. Ces éléments ne figurent
            plus : ils n’étaient pas établis. Une demande hors de Tétouan peut être étudiée, mais aucune liste de
            destinations n’est garantie sur ce site.
          </p>
          <p>
            TAMUDA INJAD n’est pas un service public. Le 15 et le 141 restent les numéros d’une urgence vitale au
            Maroc.
          </p>
          <h2 className="display pt-6 text-4xl text-navy">Comment l’entreprise travaille avec vous</h2>
          <p>
            Vous exposez un trajet. L’entreprise dit si elle peut l’organiser et dans quelles conditions. Vous n’avez
            pas à déposer un dossier médical dans le formulaire : si un document est utile, le canal vous sera indiqué
            de vive voix ou par e-mail.
          </p>
        </div>
        <aside className="card h-fit p-6 lg:col-span-5">
          <h2 className="text-lg font-semibold text-navy">Coordonnées</h2>
          <p className="mt-3">
            {company.street}
            <br />
            {company.city}, {company.country}
          </p>
          <div className="mt-4">
            <Phones />
          </div>
          <a className="mt-3 inline-block font-semibold text-navy" href={`mailto:${company.email}`}>
            {company.email}
          </a>
        </aside>
      </section>
      <section className="wrap py-16" aria-labelledby="galerie-apropos">
        <p className="eyebrow">En images</p>
        <h2 id="galerie-apropos" className="display mt-3 max-w-2xl text-4xl text-navy">
          L’équipe et les véhicules en images.
        </h2>
        <PhotoCarousel
          items={localizedPhotos(aboutGalleryFr, "fr")}
          lang="fr"
          label="Photos de l’équipe et des véhicules TAMUDA INJAD"
        />
      </section>
      <section className="wrap pb-16" aria-labelledby="galerie-equipement">
        <p className="eyebrow">Dans l’habitacle</p>
        <h2 id="galerie-equipement" className="display mt-3 max-w-2xl text-4xl text-navy">
          Le matériel à bord, en images.
        </h2>
        <p className="mt-4 max-w-2xl text-muted">
          Photos prises dans l’habitacle d’une ambulance de l’entreprise, sans patient. Les légendes décrivent ce
          qui est visible, sans plus.
        </p>
        <PhotoCarousel
          items={localizedPhotos(equipmentGalleryFr, "fr")}
          lang="fr"
          label="Matériel à bord d’une ambulance TAMUDA INJAD"
        />
      </section>
      <section className="bg-white py-14">
        <div className="wrap">
          <h2 className="display text-4xl text-navy">Les prestations</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  to="/services/$slug"
                  params={{ slug: service.slug }}
                  className="card block p-5 font-semibold text-navy hover:-translate-y-0.5"
                >
                  {service.nav}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
