import { createFileRoute } from "@tanstack/react-router";
import { bounceService } from "@/lib/redirects";

// Ancienne page « rapatriement sanitaire » : aucun service distinct n'est
// confirmé sous ce nom. Le trajet inter-villes relève du transport sanitaire.
export const Route = createFileRoute("/_site/services/rapatriement-sanitaire")({
  beforeLoad: () => bounceService("transport-sanitaire"),
});
