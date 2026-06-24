"use client";

import { Route } from "@/src/routes/traiteur";

export default function TraiteurRoutePage() {
  const Component = Route.options.component;
  return Component ? <Component /> : null;
}
