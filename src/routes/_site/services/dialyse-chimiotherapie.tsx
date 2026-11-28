import { createFileRoute } from "@tanstack/react-router";
import { bounceService } from "@/lib/redirects";

export const Route = createFileRoute("/_site/services/dialyse-chimiotherapie")({
  beforeLoad: () => bounceService("transport-sanitaire"),
});
