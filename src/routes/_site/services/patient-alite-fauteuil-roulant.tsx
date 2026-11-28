import { createFileRoute } from "@tanstack/react-router";
import { bounceService } from "@/lib/redirects";

export const Route = createFileRoute("/_site/services/patient-alite-fauteuil-roulant")({
  beforeLoad: () => bounceService("transport-sanitaire"),
});
