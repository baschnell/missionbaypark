import { ButtonLink, PageHero } from "@/components/ui";
import { mailto, SITE } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Press & Newsroom",
  description:
    "Releases, statements, and key facts about the Mission Bay Park Conservancy.",
};

export default function PressPage() {
  return (
    <>
      <PageHero
        crumb="Home / Press & Newsroom"
        title="Press &"
        accent="Newsroom"
        accentClass="accent-ocean"
        lede="Releases, statements, and key facts about the Mission Bay Park Conservancy — a citizen-led 501(c)(3) nonprofit founded in 2026 to help the community deliver on the Mission Bay Park Master Plan."
      />

      <section className="section section-white">
        <div className="container">
          <p className="section-kicker">Featured release · May 6, 2026</p>
          <article className="press-card" style={{ marginBottom: "2rem" }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "2rem", marginTop: 0 }}>
              Mission Bay Park Conservancy Launches to Partner with City and
              Community on Central Park Model for San Diego&apos;s Largest
              Aquatic Park
            </h2>
            <p>
              A citizen-led 501(c)(3) nonprofit fulfilling the 80-year-old promise
              of America&apos;s largest aquatic park — pioneered by New York&apos;s
              Central Park Conservancy and locally adapted by Forever Balboa Park.
            </p>
            <div className="cta-actions">
              <ButtonLink href="/pr-launch">Read full release →</ButtonLink>
              <ButtonLink href={mailto("Media inquiry", undefined, SITE.pressEmail)} variant="secondary">
                Media inquiry
              </ButtonLink>
            </div>
          </article>

          <div className="card-grid">
            <article className="press-card">
              <p className="section-kicker">May 6, 2026 · Launch</p>
              <h3>
                Mission Bay Park Conservancy Launches…
              </h3>
              <p>
                Citizen-led 501(c)(3) launches to fulfill the 80-year-old promise
                of America&apos;s largest aquatic park.
              </p>
              <Link href="/pr-launch">Read release →</Link>
            </article>
            <article className="press-card">
              <p className="section-kicker">May 6, 2026 · Conservancy Report</p>
              <h3>Three-Year Budget Trajectory: Proposed vs. Adopted</h3>
              <p>
                A complete proposed-vs-adopted comparison across FY2025, FY2026,
                and FY2027 — with archival updates on the June adoption and August
                restroom reopenings.
              </p>
              <Link href="/report-budget-trajectory">Read the report →</Link>
            </article>
            <article className="press-card">
              <p className="section-kicker">May 7, 2026 · Research Brief</p>
              <h3>What AB 2525 Means for Mission Bay Park</h3>
              <p>
                Historical research brief analyzing AB 2525 (Ward). The bill was
                ordered to the inactive file on May 27, 2026.
              </p>
              <Link href="/report-ab2525">Read the brief →</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container card-grid">
          <article className="info-panel">
            <h3>Media contact</h3>
            <p>
              <strong>Bradley Schnell, Founder</strong>
              <br />
              Mission Bay Park Conservancy
              <br />
              <a href={`mailto:${SITE.pressEmail}`}>{SITE.pressEmail}</a>
              <br />
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </p>
          </article>
          <article className="info-panel">
            <h3>About in 50 words</h3>
            <p>
              The Mission Bay Park Conservancy is a citizen-led 501(c)(3)
              nonprofit founded in 2026 (tax-exempt status pending) to deliver on
              the vision of the Mission Bay Park Master Plan. We operate as a
              community catalyst — private funds, professional expertise, and
              community programming — while public ownership remains intact.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
