import { createFileRoute } from "@tanstack/react-router";
import { bounceService } from "@/lib/redirects";

export const Route = createFileRoute("/_site/services/ambulance-24h-24")({
  beforeLoad: () => bounceService("intervention-24h"),
});
