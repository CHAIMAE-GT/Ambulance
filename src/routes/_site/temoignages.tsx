import { createFileRoute } from "@tanstack/react-router";
import { bounce } from "@/lib/redirects";

// Ancienne page « témoignages » : la section avis la remplace.
export const Route = createFileRoute("/_site/temoignages")({
  beforeLoad: () => bounce("/avis"),
});
