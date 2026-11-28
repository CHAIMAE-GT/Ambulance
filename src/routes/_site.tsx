import { createFileRoute, Outlet } from "@tanstack/react-router";
import { Shell } from "@/components/chrome";
import { RootNotFoundPage } from "@/components/not-found";

export const Route = createFileRoute("/_site")({
  notFoundComponent: RootNotFoundPage,
  component: () => (
    <Shell>
      <Outlet />
    </Shell>
  ),
});
