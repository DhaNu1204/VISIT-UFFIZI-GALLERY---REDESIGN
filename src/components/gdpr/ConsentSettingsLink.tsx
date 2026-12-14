"use client";

import { useEffect, useState } from "react";
import { getWindow, openConsentSettings } from "@/lib/consent";

/**
 * Footer link that re-opens Google's consent message. Hidden until the CMP's
 * API is ready (it does not exist for visitors who never see the message).
 */
export default function ConsentSettingsLink({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const w = getWindow();
    if (!w) return;
    w.googlefc = w.googlefc || {};
    w.googlefc.callbackQueue = w.googlefc.callbackQueue || [];
    w.googlefc.callbackQueue.push({ CONSENT_API_READY: () => setReady(true) });
  }, []);

  if (!ready) return null;

  return (
    <button type="button" onClick={openConsentSettings} className={className}>
      {label}
    </button>
  );
}
