"use client";

import { Route } from "@/src/routes/actualites";

export default function ActualitesRoutePage() {
  const Component = Route.options.component;
  return Component ? <Component /> : null;
}
