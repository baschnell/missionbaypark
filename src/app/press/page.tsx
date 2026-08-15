import { ButtonLink, PageHero } from "@/components/ui";
import { mailto, SITE } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Press & Newsroom",
  description:
    "Releases, statements, and coverage about the Mission Bay Park Conservancy.",
};

const CLIPS = [
  {
    date: "Aug 12–14, 2026",
    kind: "Coverage",
    title: "City announces temporary reopen of 13 Mission Bay restrooms",
    blurb:
      "Gloria, LaCava (D1), and Campbell (D2) fund a Dec. 31 restore; Parks begins reopening named facilities Aug 14. Conservancy advocated; City executed. Fiesta Island portables not included.",
    href: "/progress",
    label: "See Progress log →",
  },
  {
    date: "Aug 4, 2026",
    kind: "Interview",
    title: "KPBS Midday Edition: Mission Bay Park restrooms remain closed — what’s next",
    blurb:
      "Bradley Schnell on the closures, civic partnership, and a Special Use Permit discussion with Parks & Rec (outcome unverified).",
    href: "https://www.kpbs.org/podcasts/kpbs-midday-edition/mission-bay-park-restrooms-remain-closed-whats-next",
    label: "Listen at KPBS →",
    external: true,
  },
  {
    date: "Jul 14, 2026",
    kind: "Op-ed",
    title:
      "A civic partnership can provide the stewardship Mission Bay deserves",
    blurb:
      "Schnell op-ed in Beach & Bay Press / OB Rag. Byline says “founder and board chair” — self-description; founding Board slate not yet seated.",
    href: "https://obrag.org/2026/07/a-civic-partnership-can-provide-the-stewardship-mission-bay-deserves/",
    label: "Read at obrag.org →",
    external: true,
  },
  {
    date: "Early July 2026",
    kind: "Coverage",
    title: "Mission Bay restrooms close under adopted FY2027 budget",
    blurb:
      "13 permanent restrooms closed; 7 Fiesta Island portables removed. Local TV and Times of San Diego coverage; Schnell quoted.",
    href: "https://timesofsandiego.com/life/2026/07/15/mission-bay-park-bathrooms-restrooms-city-closures/",
    label: "Times of San Diego →",
    external: true,
  },
  {
    date: "Jun 2, 2026",
    kind: "Interview",
    title: "Newsradio 600 KOGO: Bradley Schnell live",
    blurb: "Founder on air about the Conservancy and restroom advocacy.",
    href: "/progress",
    label: "Audio on Progress →",
  },
  {
    date: "May 6, 2026",
    kind: "Launch",
    title: "Launch press release",
    blurb:
      "Citizen-led 501(c)(3) launches to fulfill the promise of America’s largest aquatic park. Archival document.",
    href: "/pr-launch",
    label: "Read release →",
  },
  {
    date: "May 6, 2026",
    kind: "Conservancy Report",
    title: "Three-Year Budget Trajectory: Proposed vs. Adopted",
    blurb:
      "Archival May analysis of FY25–FY27 proposals, with Progress-log updates for June adoption and August temporary reopen.",
    href: "/report-budget-trajectory",
    label: "Read the report →",
  },
  {
    date: "May 7, 2026",
    kind: "Research Brief",
    title: "What AB 2525 Means for Mission Bay Park",
    blurb:
      "Historical research brief. Bill ordered inactive May 27; not enacted; still on Assembly inactive file mid-August.",
    href: "/report-ab2525",
    label: "Read the brief →",
  },
] as const;

export default function PressPage() {
  return (
    <>
      <PageHero
        crumb="Home / Press & Newsroom"
        title="Press &"
        accent="Newsroom"
        accentClass="accent-ocean"
        lede="Releases, interviews, and coverage about the Mission Bay Park Conservancy — a citizen-led 501(c)(3) nonprofit founded in 2026 (tax-exempt status pending) to help the community deliver on the Mission Bay Park Master Plan."
      />

      <section className="section section-white">
        <div className="container">
          <p className="section-kicker">Latest · August 2026</p>
          <article className="press-card" style={{ marginBottom: "2rem" }}>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "2rem",
                marginTop: 0,
              }}
            >
              Temporary reopen of 13 Mission Bay restrooms — dated facts
            </h2>
            <p>
              FY2027 closed thirteen named Mission Bay comfort stations in early
              July. On August 12–14 the City announced and began a temporary
              restore funded only through December 31, 2026. Fiesta Island
              portables remain cut. Full sourced timeline on Progress.
            </p>
            <div className="cta-actions">
              <ButtonLink href="/progress">Open Progress log →</ButtonLink>
              <ButtonLink
                href={mailto("Media inquiry", undefined, SITE.pressEmail)}
                variant="secondary"
              >
                Media inquiry
              </ButtonLink>
            </div>
          </article>

          <div className="card-grid">
            {CLIPS.map((clip) => (
              <article key={`${clip.date}-${clip.title}`} className="press-card">
                <p className="section-kicker">
                  {clip.date} · {clip.kind}
                </p>
                <h3>{clip.title}</h3>
                <p>{clip.blurb}</p>
                {"external" in clip && clip.external ? (
                  <a href={clip.href} target="_blank" rel="noopener noreferrer">
                    {clip.label}
                  </a>
                ) : (
                  <Link href={clip.href}>{clip.label}</Link>
                )}
              </article>
            ))}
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
              community programming — while public ownership remains intact. A
              founding Board of 7–11 trustees is still being recruited.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
