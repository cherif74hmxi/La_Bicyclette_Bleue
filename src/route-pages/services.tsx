"use client";

import { Route } from "@/src/routes/services";

export default function ServicesRoutePage() {
  const Component = Route.options.component;
  return Component ? <Component /> : null;
}
