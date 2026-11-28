import { createFileRoute } from "@tanstack/react-router";
import { ArLayout } from "@/components/chrome";

export const Route = createFileRoute("/_site/ar")({
  component: ArLayout,
});
