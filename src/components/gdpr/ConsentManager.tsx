"use client";

import { useEffect } from "react";
import { startConsentHandling } from "@/lib/consent";

/** Reads the Google CMP's consent signals and loads optional services after consent. */
export default function ConsentManager() {
  useEffect(() => {
    startConsentHandling();
  }, []);
  return null;
}
