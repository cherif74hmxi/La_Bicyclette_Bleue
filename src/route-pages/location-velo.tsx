"use client";

import { Route } from "@/src/routes/location-velo";

export default function LocationVeloRoutePage() {
  const Component = Route.options.component;
  return Component ? <Component /> : null;
}
