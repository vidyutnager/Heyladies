"use client";

import { useEffect, useState } from "react";
import { storeClock } from "@/lib/data";

export function useClock() {
  const [clock, setClock] = useState<ReturnType<typeof storeClock> | null>(null);
  useEffect(() => {
    setClock(storeClock());
  }, []);
  return clock;
}
