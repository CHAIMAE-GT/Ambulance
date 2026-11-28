import { redirect } from "@tanstack/react-router";

export function bounce(to: "/faq" | "/contact" | "/a-propos") {
  throw redirect({ to, replace: true });
}

export function bounceService(slug: string) {
  throw redirect({ to: "/services/$slug", params: { slug }, replace: true });
}
