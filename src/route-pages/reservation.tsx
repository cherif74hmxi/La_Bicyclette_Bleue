"use client";

import { Route } from "@/src/routes/reservation";

export default function ReservationRoutePage() {
  const Component = Route.options.component;
  return Component ? <Component /> : null;
}
