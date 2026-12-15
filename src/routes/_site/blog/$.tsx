import { createFileRoute, notFound } from "@tanstack/react-router";

// Ancien comportement : toute URL /blog/… inconnue renvoyait une 301 vers
// /faq. Un moteur y voit une page qui existe encore, et un visiteur est
// envoyé sur une page sans rapport. Une 404 franche est la bonne réponse.
export const Route = createFileRoute("/_site/blog/$")({
  beforeLoad: () => {
    throw notFound();
  },
});
