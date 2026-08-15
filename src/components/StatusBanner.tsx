"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SITE_STATUS_ALERT } from "@/lib/facts";

export function StatusBanner() {
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    document.body.dataset.statusBanner = dismissed ? "off" : "on";
    return () => {
      delete document.body.dataset.statusBanner;
    };
  }, [dismissed]);

  if (dismissed) return null;

  return (
    <div className="site-alert" role="status">
      <div className="site-alert-inner container">
        <span className="site-alert-dot" aria-hidden="true" />
        <p className="site-alert-text">
          <strong>{SITE_STATUS_ALERT.kicker}</strong>{" "}
          {SITE_STATUS_ALERT.text}{" "}
          <Link href={SITE_STATUS_ALERT.href} className="site-alert-link">
            {SITE_STATUS_ALERT.linkLabel}
          </Link>
        </p>
        <button
          type="button"
          className="site-alert-close"
          aria-label="Dismiss status notice"
          onClick={() => setDismissed(true)}
        >
          ×
        </button>
      </div>
    </div>
  );
}
