"use client";

import { Route } from "@/src/routes/livraison";

export default function LivraisonRoutePage() {
  const Component = Route.options.component;
  return Component ? <Component /> : null;
}
