import { ButtonLink, PageHero } from "@/components/ui";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Launch Press Release · May 6, 2026",
  description:
    "Archival launch press release for the Mission Bay Park Conservancy, May 6, 2026.",
};

export default function PrLaunchPage() {
  return (
    <>
      <PageHero
        crumb="Press Release · May 6, 2026"
        title="Mission Bay Park Conservancy Launches"
        accent="to Partner with City and Community"
        accentClass="accent-ocean"
        lede="A citizen-led 501(c)(3) nonprofit fulfilling the 80-year-old promise of America's largest aquatic park — through a proven public-private partnership model pioneered by New York's Central Park Conservancy and locally adapted by Forever Balboa Park."
      />

      <section className="section section-white">
        <div className="container prose-report">
          <p className="notice">
            <strong>Archival document.</strong> This is the launch press release
            as issued May 6, 2026. Near-term targets described here (first
            adopted restroom; initial founding Board cohort within 60 days /
            ~July 5) had not shipped as of August 15, 2026 — logged as slipped on{" "}
            <Link href="/progress">Progress</Link>. Tax-exempt status remains
            pending; founding Board recruitment remains open. The release&apos;s
            reference to &ldquo;25 restrooms&rdquo; reflected the April draft
            package (13 Mission Bay + 5 Shoreline + 7 Fiesta Island). After the
            May Revise and June 9 adoption, the operated cut was 13 Mission Bay
            restrooms (−5.68 GMW2, −$546,996) plus 7 Fiesta Island portables
            (−$17,640). Those 13 closed in early July; a temporary City reopen
            began August 14 funded only through Dec. 31 — see Progress for the
            named facilities and funding split.
          </p>

          <p>
            <strong>For Immediate Release · May 6, 2026</strong>
            <br />
            Contact: Bradley Schnell, Founder & President
            <br />
            Email: info@missionbaypark.org · Web: www.missionbaypark.org
          </p>

          <p>
            SAN DIEGO, CA — Following founder Bradley Schnell&apos;s announcement
            at the prior night&apos;s City Council budget hearing, the Mission Bay
            Park Conservancy is officially launching as a citizen-led initiative
            to help San Diego deliver on the Mission Bay Park Master Plan. We aim
            to help our city and grow a cultural movement — steadily and together.
            Because we all care about the same thing: a clean, safe, well-loved
            park that works for every San Diegan.
          </p>

          <p>
            Spanning over 4,235 acres of dynamic waterfront — roughly equal parts
            land and water — Mission Bay Park welcomes more than 100,000 visitors
            on peak summer days and generates tens of millions in annual lease
            revenue. At a pivotal moment with growing needs and new opportunities
            for habitat restoration and resilience, the Conservancy is stepping
            forward as a community catalyst: raising private philanthropic
            support, delivering professional stewardship, and accelerating
            progress on the 1994 Master Plan while keeping full public ownership
            firmly in City hands.
          </p>

          <blockquote className="quote">
            &ldquo;This nonprofit is designed to be a community catalyst —
            bringing together public and private efforts to turn vision into
            action,&rdquo; said Bradley Schnell, Founder and President. &ldquo;My
            connection to Mission Bay started with a simple walk through the park,
            where I came across the deteriorating remains of the original Visitor
            Center — an iconic structure that had clearly been forgotten. I
            didn&apos;t just see what was there; I saw what it could become. What
            we&apos;ve done there is a proof of concept for what&apos;s possible
            across the entire bay when we strike the right balance between
            environmental stewardship, community needs, and respect for the
            site&apos;s history. This organization is for the Park by the
            People.&rdquo;
          </blockquote>

          <h2>Four Proven Pillars</h2>
          <ol>
            <li>
              <strong>Raise Sustainable Private Funds & Build an Endowment</strong>{" "}
              — Creating a reliable revenue stream through memberships, major
              donors, corporate partnerships, and foundation grants that
              supplements (never replaces) City resources.
            </li>
            <li>
              <strong>Deliver Professional Maintenance & Operations</strong> —
              Tackling the deferred-maintenance backlog with privately funded
              crews focused on restrooms, pathways, fire rings, landscaping,
              patrols, and water-quality monitoring.
            </li>
            <li>
              <strong>
                Activate the Park Through Vibrant Programming & Community
                Engagement
              </strong>{" "}
              — Fast-tracking free events, festivals, guided walks, kayak clinics,
              volunteer cleanups, and youth programs while building a park-wide
              Volunteer Task Force.
            </li>
            <li>
              <strong>
                Convene Diverse Constituencies, Lead the Master Plan Update &
                Build Public-Private Partnerships
              </strong>{" "}
              — Bringing leaseholders, environmental advocates, sailors, families,
              scientists, and the broader Mission Bay community together to
              accomplish shared goals.
            </li>
          </ol>

          <h2>Immediate Priorities</h2>
          <ul>
            <li>
              Building a strong coalition of diverse interests around shared
              values, in coordination with the City and other community groups
            </li>
            <li>
              Partnering with the City of San Diego to adopt and support
              maintenance of Mission Bay restrooms at risk under the FY2027 budget
              — modeled on Forever Balboa Park&apos;s Special Use Permit framework
            </li>
            <li>
              Advancing environmental restoration, including the long-promised Rose
              Creek wetlands and Pacific Coast Flyway habitats
            </li>
            <li>Launching the park-wide Volunteer Task Force</li>
            <li>Establishing a distinguished founding Board of Directors</li>
          </ul>

          <h2>About the Mission Bay Park Conservancy</h2>
          <p>
            The Mission Bay Park Conservancy is a 501(c)(3) nonprofit organization
            founded in 2026 to preserve, enhance, and activate Mission Bay Park as
            a world-class public waterfront for every San Diegan. Inspired by the
            Central Park Conservancy model and in close partnership with the City
            of San Diego, it provides dedicated fundraising, professional
            maintenance, vibrant programming, and transparent stewardship — all
            while keeping ownership firmly in public hands. Tax-exempt status
            pending.
          </p>

          <p>
            <em>For the Park by the People.</em>
          </p>

          <div className="cta-actions">
            <ButtonLink href="/press">← Back to Press</ButtonLink>
            <ButtonLink href="/leadership" variant="secondary">
              Founding Board Interest
            </ButtonLink>
            <ButtonLink href="/donate" variant="ghost">
              Become a Founding Donor
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
