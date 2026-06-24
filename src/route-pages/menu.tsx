"use client";

import { Route } from "@/src/routes/menu";

export default function MenuRoutePage() {
  const Component = Route.options.component;
  return Component ? <Component /> : null;
}
