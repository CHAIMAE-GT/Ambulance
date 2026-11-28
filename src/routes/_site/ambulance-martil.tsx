import { createFileRoute, notFound } from "@tanstack/react-router";
import { LocalCityBody } from "@/components/local-city";
import { getLocalCity } from "@/lib/local-cities";
import { pageMeta } from "@/lib/site";

export const Route = createFileRoute("/_site/ambulance-martil")({
  loader: () => {
    const city = getLocalCity("ambulance-martil");
    if (!city) throw notFound();
    return city;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [] };
    return pageMeta(loaderData.seoTitle, loaderData.description, `/${loaderData.slug}`);
  },
  component: Page,
});

function Page() {
  const city = Route.useLoaderData();
  return (
    <main id="contenu">
      <LocalCityBody city={city} />
    </main>
  );
}
