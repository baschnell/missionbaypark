import Link from "next/link";
import type { ReactNode } from "react";
import { TRUST_CLOSING, TRUST_TIMELINE } from "@/lib/site";

export function TrustFrame() {
  return (
    <section className="trust-frame" aria-labelledby="trust-heading">
      <div className="container">
        <p className="section-kicker" id="trust-heading">
          Public trust
        </p>
        <div className="trust-grid">
          {TRUST_TIMELINE.map((item) => (
            <div key={item.year} className="trust-item">
              <p className="trust-year">{item.year}</p>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
        <p className="trust-closing">{TRUST_CLOSING}</p>
      </div>
    </section>
  );
}

export function PageHero({
  crumb,
  title,
  accent,
  lede,
  accentClass = "",
  actions,
}: {
  crumb: string;
  title: ReactNode;
  accent?: string;
  lede: ReactNode;
  accentClass?: string;
  actions?: ReactNode;
}) {
  return (
    <header className={`page-hero ${accentClass}`.trim()}>
      <div className="page-hero-inner">
        <p className="hero-crumb">{crumb}</p>
        <h1>
          {title}
          {accent ? (
            <>
              <br />
              <span className="accent">{accent}</span>
            </>
          ) : null}
        </h1>
        <div className="hero-sub">{lede}</div>
        {actions ? <div className="hero-actions">{actions}</div> : null}
      </div>
    </header>
  );
}

export function CtaBand({
  title,
  lede,
  children,
}: {
  title: string;
  lede?: string;
  children: ReactNode;
}) {
  return (
    <section className="cta-band">
      <div className="container-narrow">
        <h2>{title}</h2>
        {lede ? <p>{lede}</p> : null}
        <div className="cta-actions">{children}</div>
      </div>
    </section>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  external?: boolean;
}) {
  const className =
    variant === "primary"
      ? "btn btn-primary"
      : variant === "secondary"
        ? "btn btn-secondary"
        : "btn btn-ghost";

  if (href.startsWith("mailto:") || external) {
    return (
      <a
        href={href}
        className={className}
        {...(external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
