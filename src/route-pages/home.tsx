"use client";

import { Route } from "@/src/routes/index";

export default function HomeRoutePage() {
  const Component = Route.options.component;
  return Component ? <Component /> : null;
}
