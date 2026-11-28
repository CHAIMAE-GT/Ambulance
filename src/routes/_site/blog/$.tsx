import { createFileRoute } from "@tanstack/react-router";
import { bounce } from "@/lib/redirects";

export const Route = createFileRoute("/_site/blog/$")({
  beforeLoad: () => bounce("/faq"),
});
