import { createFileRoute, redirect } from "@tanstack/react-router";

/** Menu address printed in older restaurant listings. */
export const Route = createFileRoute("/meal-listing")({
  beforeLoad: () => {
    throw redirect({ to: "/menu", statusCode: 301 });
  },
});
