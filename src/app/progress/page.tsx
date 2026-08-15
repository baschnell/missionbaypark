import { MailtoForm } from "@/components/MailtoForm";
import { ButtonLink, PageHero } from "@/components/ui";
import { RESTROOM_FACILITIES_13 } from "@/lib/facts";
import { mailto } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Progress & Visible Wins",
  description:
    "Dated, sourced log of Conservancy milestones, press coverage, and FY2027 restroom outcomes.",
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
    title: "Parks begins temporary reopen of 13 named Mission Bay comfort stations",
    body: (
      <>
        <p>
          Parks staff began restoring service at the thirteen facilities named in
          the August 12 announcement: {RESTROOM_FACILITIES_13.join(", ")}.
          Funding is $200,000 through December 31, 2026 only — not a budget
          amendment and not full-fiscal-year coverage. Mid-year budget review will
          decide January–June 2027. The Conservancy advocated for reopenings; the
          City, with D1, D2, and state-grant dollars, executed the temporary
          restore. Seven Fiesta Island portables were not included.
        </p>
      </>
    ),
    links: [
      {
        href: "https://www.nbcsandiego.com/news/local/city-reopens-mission-bay-restrooms-after-pushback-from-residents/4060178/",
        label: "NBC 7 ›",
        external: true,
      },
      {
        href: "https://timesofsandiego.com/",
        label: "Times of San Diego ›",
        external: true,
      },
    ],
  },
  {
    date: "Aug 12, 2026",
    iso: "2026-08-12",
    title:
      "Gloria, LaCava (D1), and Campbell (D2) announce temporary Mission Bay restroom restore",
    body: (
      <p>
        Mayor Todd Gloria, Council President Joe LaCava, and Councilmember
        Jennifer Campbell announced a temporary restore of the 13 closed Mission
        Bay restrooms. Parks Director Andy Field said staff would restore
        service. Funding: $100,000 Mayor/General Fund from a higher-than-expected
        state housing/homelessness grant ($25M vs $12.5M expected) plus $50,000
        CPPS each from D1 and D2 — $200,000 total through Dec. 31. Fiesta Island
        portables were not in this action.
      </p>
    ),
    links: [
      {
        href: "https://www.sandiegouniontribune.com/",
        label: "Union-Tribune coverage ›",
        external: true,
      },
      {
        href: "https://www.kpbs.org/",
        label: "KPBS ›",
        external: true,
      },
    ],
  },
  {
    date: "Aug 4, 2026",
    iso: "2026-08-04",
    title:
      "Mission Bay Park Committee item 305 — letter urging reopen; KPBS Midday Edition",
    body: (
      <p>
        The Mission Bay Park Committee took up item 305: a letter asking the Mayor
        and Council to reopen comfort stations. The same day, founder Bradley
        Schnell appeared on KPBS Midday Edition about the closures and next steps.
        On air he said the Conservancy was meeting Parks & Recreation that week
        about a Special Use Permit; outcome unverified as of August 15 — no SUP
        grant is claimed here. A radio line that De Anza Natural was “being heard”
        at the Coastal Commission that month is not treated as a hearing outcome;
        no CCC staff report/agenda item for De Anza Natural was verified for the
        August 12–14 Scotts Valley meeting.
      </p>
    ),
    links: [
      {
        href: "https://www.kpbs.org/podcasts/kpbs-midday-edition/mission-bay-park-restrooms-remain-closed-whats-next",
        label: "KPBS Midday Edition ›",
        external: true,
      },
    ],
  },
  {
    date: "Jul 24, 2026",
    iso: "2026-07-24",
    title: "Mayor Gloria rejects Campillo proposal to reopen with ballot-measure savings",
    body: (
      <p>
        Councilmember Raul Campillo (D7) had proposed roughly $540,000 from $1.8M
        freed by a postponed November ballot measure to reopen Mission Bay
        restrooms. On July 24, Mayor Gloria rejected the proposal and said the
        City would revisit the issue in FY2028 budgeting.
      </p>
    ),
    links: [
      {
        href: "https://www.sandiegouniontribune.com/2026/07/27/san-diego-leaders-at-odds-over-paying-to-reopen-closed-mission-bay-restrooms/",
        label: "Union-Tribune ›",
        external: true,
      },
    ],
  },
  {
    date: "Jul 15, 2026",
    iso: "2026-07-15",
    title: "Campillo proposes ~$540k reopen funding from postponed ballot measure savings",
    body: (
      <p>
        After the closures took effect, Councilmember Raul Campillo (D7) proposed
        using about $540,000 of $1.8M in election costs freed when a November
        ballot measure was postponed. The proposal did not advance after the
        Mayor&apos;s July 24 rejection.
      </p>
    ),
    links: [
      {
        href: "https://timesofsandiego.com/life/2026/07/15/mission-bay-park-bathrooms-restrooms-city-closures/",
        label: "Times of San Diego ›",
        external: true,
      },
    ],
  },
  {
    date: "Jul 14, 2026",
    iso: "2026-07-14",
    title:
      "Schnell op-ed: “A civic partnership can provide the stewardship Mission Bay deserves”",
    body: (
      <p>
        Beach & Bay Press / OB Rag publishes an op-ed by Bradley Schnell on civic
        partnership and Mission Bay stewardship. The byline describes him as
        “founder and board chair” — a self-description; no public slate of
        founding trustees has been seated, and recruitment of 7–11 trustees
        remains open.
      </p>
    ),
    links: [
      {
        href: "https://obrag.org/2026/07/a-civic-partnership-can-provide-the-stewardship-mission-bay-deserves/",
        label: "Read at obrag.org ›",
        external: true,
      },
    ],
  },
  {
    date: "Early July 2026",
    iso: "2026-07-08",
    title:
      "13 Mission Bay restrooms close; 7 Fiesta Island portables removed — ABC 10News & others",
    body: (
      <p>
        After the July 4 weekend, the 13 permanent Mission Bay restrooms closed
        under the adopted FY2027 budget, and 7 of 14 Fiesta Island portables were
        removed. Local TV and print covered the closures; founder Bradley Schnell
        was quoted on the Conservancy&apos;s readiness to partner. Denominator
        figures in coverage vary (13 of 28 vs 13 of 24); the Conservancy names the
        thirteen facilities later listed for temporary reopen rather than papering
        over the conflict.
      </p>
    ),
    links: [
      {
        href: "https://timesofsandiego.com/life/2026/07/15/mission-bay-park-bathrooms-restrooms-city-closures/",
        label: "Times of San Diego ›",
        external: true,
      },
      {
        href: "https://www.10news.com/",
        label: "ABC 10News ›",
        external: true,
      },
      {
        href: "https://www.nbcsandiego.com/",
        label: "NBC 7 ›",
        external: true,
      },
    ],
  },
  {
    date: "Jun 9–10, 2026",
    iso: "2026-06-09",
    title:
      "City Council adopts FY2027; Mission Bay restroom cuts not restored",
    body: (
      <p>
        On June 9, the San Diego City Council unanimously adopted the FY2027
        budget. Mission Bay restroom cuts were not restored. Official Parks line
        items: close 13 Mission Bay restrooms (−5.68 GMW2, −$546,996) and reduce
        7 Fiesta Island portables (−$17,640). Mayor Gloria signed June 10; FY27
        started July 1.
      </p>
    ),
    links: [
      {
        href: "https://timesofsandiego.com/politics/2026/06/09/san-diego-arts-parks-libraries-spared-budget-passed/",
        label: "Times of San Diego ›",
        external: true,
      },
      {
        href: "https://www.sandiego.gov/sites/default/files/2026-06/summaryoffiscalyear2027budgetchanges.pdf",
        label: "City FY2027 budget changes PDF ›",
        external: true,
      },
      {
        href: "https://voiceofsandiego.org/2026/06/11/after-months-of-san-diego-budget-talks-heres-what-did-and-didnt-make-the-cut/",
        label: "Voice of San Diego ›",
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
        KGTV reports on the then-pending proposal to close Mission Bay public
        restrooms, with founder Bradley Schnell explaining why the Conservancy
        was pushing back — and stood ready to partner to keep facilities open.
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
        Park&apos;s Surplus Land Act exemption to a housing-specific deposit
        mandate. On May 27, 2026, the bill was ordered to the inactive file at
        Assembly Member Chris Ward&apos;s request. As of mid-August 2026 it
        remained on the Assembly Inactive File (e.g. Aug 17 item A-17). It was
        not enacted; treat as dead for this session unless taken off the file.
        Our brief is historical research.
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
        proposed FY2027 budget cuts and prevent closure of public restrooms across
        Mission Bay, Shoreline Parks, and Fiesta Island.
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
        CBS 8 covers the then-proposed closure package, with the Conservancy on
        record that it was willing to work with the City to help keep restrooms
        open.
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
        restored 1.82 FTE and related non-personnel funding for Shoreline Parks
        restroom maintenance — reversing five shoreline facilities from the April
        draft. Mission Bay&apos;s 13 restrooms and seven Fiesta Island portables
        remained in the cut package heading into the June adoption vote.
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
        initiative to help the City deliver on the Mission Bay Park Master Plan.
      </p>
    ),
  },
  {
    date: "May 5, 2026",
    iso: "2026-05-05",
    title: "Founding Board recruitment opened",
    body: (
      <p>
        Public call for founding Board of Directors published — recruiting for
        finance, legal, environmental science, community organizing, and
        lived-Mission-Bay expertise. As of August 15, 2026, recruitment remains
        open; no public slate of 7–11 trustees has been seated. The May 6 launch
        release&apos;s “initial cohort within 60 days” target (~July 5) was
        missed and is logged here as slipped.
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
        Independent analysis of Mission Bay&apos;s FY25 → FY27 fiscal trajectory,
        documenting the proposed front-line FTE reductions and draft restroom
        package. Archival document — see post-adoption updates on this Progress
        log.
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
        Detailed analysis of California AB 2525. Now a historical research
        document — the bill was ordered inactive May 27 and was not enacted.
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
        Near-term targets in that release (first adopted restroom and initial
        Board cohort within 60 days) had not shipped as of August 15, 2026.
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
        lede="Public accountability is the model. This page is a dated, sourced log of what happened — Conservancy milestones, City budget outcomes, and press — updated as we go."
      />

      <section className="section section-white">
        <div className="container">
          <p className="section-kicker">The promise</p>
          <h2 className="section-title">
            Wins are public, dated, and sourced.
          </h2>
          <p className="section-lede">
            Every milestone below is verifiable, time-stamped, and linked where
            possible. When something slips — like the launch promise of a seated
            founding Board cohort within 60 days — we log that with the same
            honesty.
          </p>

          <div className="progress-log">
            {ENTRIES.map((entry) => (
              <article
                key={`${entry.iso}-${entry.title}`}
                className="progress-entry"
              >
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
                      <a
                        href="/audio/kogo-bradley-schnell-2026-06-02.mp3"
                        download
                      >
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
          <p className="section-kicker">Still open</p>
          <h2 className="section-title">What has not shipped yet</h2>
          <p className="section-lede">
            Honest gaps matter as much as wins. As of August 15, 2026:
          </p>
          <div className="card-grid">
            <article className="info-panel">
              <h3>No first adopted restroom</h3>
              <p>
                Restroom adoption under a Conservancy–City Special Use Permit has
                not been announced. An SUP is still sought, not granted.
              </p>
            </article>
            <article className="info-panel">
              <h3>Founding Board still recruiting</h3>
              <p>
                Target remains 7–11 trustees. No public slate. Launch “60-day”
                cohort target slipped. Schnell remains the only publicly named
                Conservancy leader.
              </p>
            </article>
            <article className="info-panel">
              <h3>Volunteer Task Force not kicked off</h3>
              <p>
                Sign-ups are open. Training and deployment of a first cohort have
                not yet been logged.
              </p>
            </article>
            <article className="info-panel">
              <h3>Fiesta Island portables</h3>
              <p>
                Seven portables were removed under FY2027. They were not part of
                the August 12–14 temporary restore. Status otherwise unverified.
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
            One short note when we ship a milestone. No spam — just the work,
            dated and sourced.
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
