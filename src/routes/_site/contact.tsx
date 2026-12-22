import { createFileRoute } from "@tanstack/react-router";
import { ContactForm, JsonLd, Phones, SmartImg, WhatsAppLink } from "@/components/blocks";
import { businessJsonLd, company, pageMeta, breadcrumbJsonLd, webPageJsonLd } from "@/lib/site";

export const Route = createFileRoute("/_site/contact")({
  head: () =>
    pageMeta(
      "Contact ambulance Tétouan | TAMUDA INJAD",
      "Appelez TAMUDA INJAD au +212 667 082 907, +212 539 962 323 ou +212 539 965 656, ou écrivez à tamuda.injad@gmail.com. Avenue Hassan II, Riad Ouchak, Tétouan.",
      "/contact",
      [],
      "/photos/ambulance-devant-agence.jpg",
    ),
  component: ContactPage,
});

function ContactPage() {
  return (
    <main id="contenu">
      <JsonLd data={webPageJsonLd({ path: "/contact", type: "ContactPage", name: "Contact ambulance Tétouan | TAMUDA INJAD", description: "Appelez TAMUDA INJAD au +212 667 082 907, +212 539 962 323 ou +212 539 965 656, ou écrivez à tamuda.injad@gmail.com. Avenue Hassan II, Riad Ouchak, Tétouan." })} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", url: "/" },
          { name: "Contact", url: "/contact" },
        ])}
      />
      <JsonLd data={businessJsonLd()} />
      <header className="wrap py-16">
        <p className="eyebrow">Contact</p>
        <h1 className="display mt-3 max-w-3xl text-5xl text-navy md:text-6xl">Décrire un trajet, être rappelé.</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">
          Le plus direct reste le téléphone. Le formulaire prépare un e-mail : il n’enregistre rien sur le site et ne
          doit contenir aucune information médicale.
        </p>
      </header>
      <div className="wrap grid gap-10 pb-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <figure className="mb-6 overflow-hidden rounded-2xl border border-line bg-white">
            <SmartImg
              src="/photos/ambulance-devant-agence.jpg"
              alt="Ambulance TAMUDA INJAD stationnée devant les locaux de l’entreprise, à Tétouan."
              width={1600}
              height={900}
              loading="lazy"
              decoding="async"
              className="aspect-video w-full object-cover"
            />
            <figcaption className="p-4 text-xs leading-relaxed text-muted">
              Ambulance TAMUDA INJAD devant les locaux de l’entreprise, à Tétouan.
            </figcaption>
          </figure>
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-navy">Téléphones</h2>
            <div className="mt-3">
              <Phones />
            </div>
            <h2 className="mt-6 text-lg font-semibold text-navy">E-mail</h2>
            <a className="mt-2 inline-block font-semibold text-navy" href={`mailto:${company.email}`}>
              {company.email}
            </a>
            <WhatsAppLink className="btn btn-line mt-4 w-full" />
            <h2 className="mt-6 text-lg font-semibold text-navy">Adresse</h2>
            <p className="mt-2">
              {company.street}
              <br />
              {company.city}, {company.country}
            </p>
            <p className="mt-6 text-sm text-muted">
              Urgence vitale : <a href="tel:15">15</a> ou <a href="tel:141">141</a>, pas ces numéros en premier.
            </p>
          </div>
        </div>
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
