import { createFileRoute } from "@tanstack/react-router";
import { bounce } from "@/lib/redirects";

export const Route = createFileRoute("/_site/services/ambulance-evenementielle")({
  beforeLoad: () => bounce("/contact"),
});
