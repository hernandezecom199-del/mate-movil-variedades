import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
/** Redirect only the legacy preview path. Other unmatched URLs keep the real 404. */
export const Route = createFileRoute("/$")({
  beforeLoad: ({ params }) => {
    if (params._splat === "index") throw redirect({ to: "/", replace: true });
    throw notFound();
  },
});
