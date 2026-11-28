import { createFileRoute } from "@tanstack/react-router";
import { bounce } from "@/lib/redirects";

export const Route = createFileRoute("/_site/services/rapatriement-sanitaire")({
  beforeLoad: () => bounce("/contact"),
});
