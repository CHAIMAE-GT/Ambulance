import { createFileRoute } from "@tanstack/react-router";
import { bounce } from "@/lib/redirects";

// Ancienne page « ambulance événementielle » : l'entreprise ne confirme pas ce
// service. On renvoie vers la liste réelle des prestations, pas vers /contact.
export const Route = createFileRoute("/_site/services/ambulance-evenementielle")({
  beforeLoad: () => bounce("/services"),
});
