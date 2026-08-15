import { MailtoForm } from "@/components/MailtoForm";
import { ButtonLink, PageHero } from "@/components/ui";
import { mailto } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Progress & Visible Wins",
  description:
    "Dated, sourced log of Conservancy milestones, press coverage, and budget outcomes.",
};

type Entry = {
  date: string;
  iso: string;
  title: string;
  body: ReactNode;
  links?: { href: string; label: string; external?: boolean }[];
  audio?: boolean;
};

const ENTRIES: Entry[] = [
  {
    date: "Aug 14, 2026",
    iso: "2026-08-14",
    title:
      "City announces Mission Bay restroom reopenings after July closures",
    body: (
      <>
        <p>
          After 13 of 28 Mission Bay Park restrooms closed in July under the
          adopted FY2027 budget, the City announced those facilities would
          reopen starting August 14, 2026 — funded through the remainder of the
          year, with further budget review ahead. The Conservancy continues to
          advocate for durable partnership capacity so essential amenities are
          not subject to one-cycle cliff edges.
        </p>
      </>
    ),
    links: [
      {
        href: "https://www.nbcsandiego.com/news/local/city-reopens-mission-bay-restrooms-after-pushback-from-residents/4060178/",
        label: "Coverage at NBC 7 ›",
        external: true,
      },
    ],
  },
  {
    date: "Jun 9, 2026",
    iso: "2026-06-09",
    title: "City Council adopts FY2027 budget including Mission Bay restroom closures",
    body: (
      <p>
        On June 9, 2026, the San Diego City Council unanimously adopted the
        FY2027 budget. The adopted package included seasonal closure of 13 of
        28 Mission Bay Park restrooms (the five Shoreline Parks restrooms having
        been restored in the May Revise). Closures took effect in July 2026.
      </p>
    ),
    links: [
      {
        href: "https://timesofsandiego.com/politics/2026/06/09/san-diego-arts-parks-libraries-spared-budget-passed/",
        label: "Times of San Diego ›",
        external: true,
      },
    ],
  },
  {
    date: "Jun 2, 2026",
    iso: "2026-06-02",
    title: "Newsradio 600 KOGO: Founder Bradley Schnell live on air",
    body: (
      <p>
        Founder Bradley Schnell joins Newsradio 600 KOGO live at 7:40 a.m. to
        discuss the Conservancy and the effort to keep Mission Bay Park&apos;s
        restrooms open. Listen to the full segment (5:40).
      </p>
    ),
    audio: true,
  },
  {
    date: "May 30, 2026",
    iso: "2026-05-30",
    title:
      "ABC 10News: Mission Bay Park restroom closures move to City Council for final decision",
    body: (
      <p>
        KGTV reports on the proposal to close 13 of Mission Bay Park&apos;s 28
        public restrooms, with founder Bradley Schnell explaining why the
        Conservancy is pushing back — and stands ready to step in to keep
        facilities open.
      </p>
    ),
    links: [
      {
        href: "https://www.10news.com/",
        label: "Read at 10news.com ›",
        external: true,
      },
    ],
  },
  {
    date: "May 27, 2026",
    iso: "2026-05-27",
    title:
      "Win: AB 2525 ordered to inactive file — deposit mandate off the table",
    body: (
      <p>
        AB 2525 (Ward), as amended April 16, would have tied Mission Bay
        Park&apos;s Surplus Land Act exemption to a new mandate requiring
        disposition proceeds to be deposited into a housing-specific set-aside
        account — dollars that would otherwise flow toward the park&apos;s
        restoration and maintenance obligations. On May 27, 2026, the bill was
        ordered to the inactive file at the request of Assembly Member Chris
        Ward. The proposed deposit framework is now off the table.
      </p>
    ),
    links: [
      { href: "/report-ab2525", label: "Read our AB 2525 brief ›" },
    ],
  },
  {
    date: "May 21, 2026",
    iso: "2026-05-21",
    title:
      "OB Rag: Owner of new Mission Bay Beach Club wants a non-profit conservancy",
    body: (
      <p>
        The OB Rag carries Dave Schwab&apos;s Beach & Bay Press profile of the
        Conservancy effort — the restrooms at stake, the Forever Balboa Park
        model, and the case for a unified voice for the park.
      </p>
    ),
    links: [
      {
        href: "https://obrag.org/",
        label: "Read at obrag.org ›",
        external: true,
      },
    ],
  },
  {
    date: "May 19, 2026",
    iso: "2026-05-19",
    title:
      "Times of San Diego: Beach Club owner behind push to create Mission Bay Park Conservancy",
    body: (
      <p>
        Dave Schwab of Beach & Bay Press details how the Conservancy would offset
        the City&apos;s proposed FY2027 budget cuts and prevent the closure of
        public restrooms across Mission Bay, Shoreline Parks, and Fiesta Island.
      </p>
    ),
    links: [
      {
        href: "https://timesofsandiego.com/",
        label: "Read at timesofsandiego.com ›",
        external: true,
      },
    ],
  },
  {
    date: "May 18, 2026",
    iso: "2026-05-18",
    title:
      "CBS 8: Nearly half of Mission Bay Park public restrooms could close under budget proposal",
    body: (
      <p>
        CBS 8 covers the proposed closure of 13 of 28 Mission Bay Park restrooms,
        with the Conservancy on record that it is willing to work with the City
        to help keep the restrooms open.
      </p>
    ),
    links: [
      {
        href: "https://www.cbs8.com/",
        label: "Read at cbs8.com ›",
        external: true,
      },
    ],
  },
  {
    date: "May 13, 2026",
    iso: "2026-05-13",
    title:
      "Small win: Shoreline Parks restroom services reinstated in May Revise",
    body: (
      <p>
        In Mayor Gloria&apos;s FY2027 May Revise (released May 13), the City
        restored 1.82 FTE positions and $12,000 in non-personnel expenditures to
        reinstate restroom maintenance services at Shoreline Parks — reversing
        the proposed cuts to five shoreline facilities that had been included in
        the April Draft Budget. After the May Revise, 13 Mission Bay Park
        restrooms and seven Fiesta Island portables remained in the proposed cut
        package.
      </p>
    ),
  },
  {
    date: "May 8, 2026",
    iso: "2026-05-08",
    title:
      "OB Rag: Non-profit seeks to become Conservancy for Mission Bay Park",
    body: (
      <p>
        The OB Rag carries the launch story — the Conservancy&apos;s plan to
        maintain city-owned structures around the bay, including the visitor
        center and restrooms at risk under the proposed budget.
      </p>
    ),
  },
  {
    date: "May 6, 2026",
    iso: "2026-05-06",
    title:
      "Times of San Diego: New nonprofit begins effort to help complete Mission Bay Master Plan",
    body: (
      <p>
        First press coverage of the Conservancy&apos;s launch — the citizen-led
        initiative to help the City deliver on the Mission Bay Park Master Plan,
        one day after launch.
      </p>
    ),
  },
  {
    date: "May 5, 2026",
    iso: "2026-05-05",
    title: "Founding Board recruitment opened",
    body: (
      <p>
        Public call for founding Board of Directors published. We are recruiting
        for finance, legal, environmental science, community organizing, and
        lived-Mission-Bay expertise. Recruitment remains open.
      </p>
    ),
    links: [{ href: "/leadership", label: "Apply for the founding board ›" }],
  },
  {
    date: "May 5, 2026",
    iso: "2026-05-05",
    title: "Three-Year Budget Trajectory report published",
    body: (
      <p>
        Independent analysis of Mission Bay&apos;s FY25 → FY27 fiscal trajectory.
        Documents the proposed reduction of 14.5 front-line FTE and service
        impacts across the bay system&apos;s draft restroom package. Published
        with full data sources and risk register.
      </p>
    ),
    links: [
      { href: "/report-budget-trajectory", label: "Read the report ›" },
    ],
  },
  {
    date: "May 5, 2026",
    iso: "2026-05-05",
    title: "AB 2525 research brief published",
    body: (
      <p>
        Detailed analysis of California AB 2525 and its potential effect on the
        Mission Bay Special Lease Account framework and long-term restoration
        funding. Now an archival research document — the bill was later ordered
        inactive.
      </p>
    ),
    links: [{ href: "/report-ab2525", label: "Read the brief ›" }],
  },
  {
    date: "May 5–6, 2026",
    iso: "2026-05-06",
    title: "Launch press release issued",
    body: (
      <p>
        Public launch announcement distributed to local and regional media.
        Press kit materials posted to the press page.
      </p>
    ),
    links: [{ href: "/pr-launch", label: "Read the launch release ›" }],
  },
];

export default function ProgressPage() {
  return (
    <>
      <PageHero
        crumb="Home / Progress & Visible Wins"
        title="Show"
        accent="your work."
        lede="Public accountability is the model. This page is a dated, sourced log of what the Conservancy has actually accomplished — updated as we go."
      />

      <section className="section section-white">
        <div className="container">
          <p className="section-kicker">The promise</p>
          <h2 className="section-title">
            Wins are public, dated, and sourced.
          </h2>
          <p className="section-lede">
            The Mission Bay Park Conservancy is built on transparency. Every
            milestone below is verifiable, time-stamped, and linked to the
            documents or actions that prove it. When something doesn&apos;t go as
            planned, we log that here too — with the same date, the same detail,
            and the same honesty.
          </p>

          <div className="progress-log">
            {ENTRIES.map((entry) => (
              <article key={`${entry.iso}-${entry.title}`} className="progress-entry">
                <time dateTime={entry.iso}>{entry.date}</time>
                <h3>{entry.title}</h3>
                <div>{entry.body}</div>
                {entry.audio ? (
                  <div className="audio-block">
                    <audio
                      controls
                      preload="none"
                      src="/audio/kogo-bradley-schnell-2026-06-02.mp3"
                    >
                      Your browser does not support the audio element.
                    </audio>
                    <p>
                      <a href="/audio/kogo-bradley-schnell-2026-06-02.mp3" download>
                        Download the segment
                      </a>
                    </p>
                  </div>
                ) : null}
                {entry.links?.length ? (
                  <p style={{ marginTop: "0.75rem" }}>
                    {entry.links.map((link, i) => (
                      <span key={link.href}>
                        {i > 0 ? " · " : null}
                        {link.external ? (
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {link.label}
                          </a>
                        ) : (
                          <Link href={link.href}>{link.label}</Link>
                        )}
                      </span>
                    ))}
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <p className="section-kicker">What&apos;s next</p>
          <h2 className="section-title">Current priorities</h2>
          <p className="section-lede">
            The FY2027 adoption vote has passed. The near-term work is durable
            partnership — restroom adoption capacity, founding Board recruitment,
            Volunteer Task Force kickoff, and Master Plan advocacy — logged here
            as each milestone ships, slips, or is scrapped.
          </p>
          <div className="card-grid">
            <article className="info-panel">
              <h3>First adopted Mission Bay restroom</h3>
              <p>
                Working with Parks & Recreation to identify and adopt facilities
                under a Special Use Permit framework so care does not depend on
                mid-year scramble alone.
              </p>
            </article>
            <article className="info-panel">
              <h3>Initial founding Board cohort</h3>
              <p>
                Still recruiting 7–11 trustees. A first slate will be named
                publicly with biographies and committee assignments when seated.
              </p>
            </article>
            <article className="info-panel">
              <h3>Volunteer Task Force kickoff</h3>
              <p>
                First sign-up cohort trained and deployed on a pilot project —
                restroom support, habitat care, or visitor services.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <p className="section-kicker">Updates</p>
          <h2 className="section-title">Get progress notes by email.</h2>
          <p className="section-lede">
            One short note when we ship a milestone. No spam, no fundraising
            appeals dressed up as updates — just the work, dated and sourced.
          </p>
          <MailtoForm
            subjectPrefix="Progress updates signup"
            submitLabel="Subscribe"
            fields={[
              { name: "email", label: "Email", type: "email", required: true },
              { name: "name", label: "Name (optional)" },
            ]}
            note="Opens an email to info@missionbaypark.org. We do not store addresses on this site."
          />
          <div className="cta-actions" style={{ marginTop: "1.5rem" }}>
            <ButtonLink href="/donate">Become a founding donor</ButtonLink>
            <ButtonLink href={mailto("Media inquiry")} variant="secondary">
              Media inquiry
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
