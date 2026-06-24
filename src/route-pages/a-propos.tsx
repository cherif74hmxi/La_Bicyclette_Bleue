"use client";

import { Route } from "@/src/routes/a-propos";

export default function AProposRoutePage() {
  const Component = Route.options.component;
  return Component ? <Component /> : null;
}
