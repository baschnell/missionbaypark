import { ButtonLink, TrustFrame } from "@/components/ui";
import { mailto } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Community Catalyst. A Clean, Safe Park.",
};

export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="container">
          <p className="home-kicker">Founded 2026 · San Diego</p>
          <h1>
            Community Catalyst.
            <span className="accent"> A Clean, Safe Park.</span>
          </h1>
          <p className="home-lede">
            The Mission Bay Park Conservancy is a citizen-led initiative founded
            in 2026 to help San Diego deliver on the Mission Bay Park Master
            Plan. We are here to help our city and grow a cultural movement —
            steadily and together. Because we all care about the same thing: a
            clean, safe, well-loved park that works for every San Diegan.
          </p>
          <div className="home-status" aria-label="Current status">
            <span className="status-chip">Recruiting founding Board</span>
            <span className="status-chip">501(c)(3) incorporated</span>
            <span className="status-chip">Tax-exempt status pending</span>
            <span className="status-chip">EIN 42-1904564</span>
          </div>
          <div className="home-actions">
            <ButtonLink href="/donate">Become a founding donor</ButtonLink>
            <ButtonLink href="/engage" variant="secondary">
              Volunteer
            </ButtonLink>
            <ButtonLink href="/leadership" variant="ghost">
              Founding Board interest
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <p className="section-kicker">Visible project</p>
          <h2 className="section-title">Restroom care that lasts past one budget cycle.</h2>
          <p className="section-lede">
            Following the May Revise (which restored the five Shoreline Parks
            restrooms), 13 of 28 Mission Bay restrooms and 7 of 14 Fiesta Island
            portable restrooms remained in the FY2027 cut package. City Council
            adopted that budget on June 9, 2026. Thirteen Mission Bay restrooms
            closed in July. In mid-August 2026, the City announced those Mission
            Bay restrooms would reopen — funded through the remainder of the
            year, with further budget review ahead.
          </p>
          <p className="section-lede">
            Temporary reopenings are welcome. Sustainable care still needs
            partners. The Conservancy stands ready to work with the City,
            volunteers, and donors — supplies, coordinated service, and a
            Special Use Permit model like Forever Balboa Park — so essential
            facilities stay open and clean.
          </p>
          <div className="cta-actions">
            <ButtonLink href={mailto("Restroom adoption interest")}>
              Help adopt a restroom
            </ButtonLink>
            <ButtonLink href="/engage" variant="secondary">
              Sponsor maintenance
            </ButtonLink>
            <ButtonLink
              href="https://www.sandiego.gov/citycouncil"
              variant="ghost"
              external
            >
              Contact your City Council member →
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <p className="section-kicker">Three priorities</p>
          <h2 className="section-title">One park. Three commitments.</h2>
          <div className="priority-grid">
            <article className="priority-card">
              <p className="priority-num">01</p>
              <h3>A Clean, Safe Park</h3>
              <p>
                Back to the basics. Professional maintenance crews, a citywide
                Volunteer Task Force, reopened facilities, measurable
                cleanliness standards — working collaboratively with the City to
                protect essential restrooms and services at Mission Bay.
              </p>
              <p>
                <Link href="/engage">Volunteer with us →</Link>
              </p>
            </article>
            <article className="priority-card">
              <p className="priority-num">02</p>
              <h3>A Restored Park</h3>
              <p>
                Restoring the vision — and amplifying the work already underway.
                The Conservancy is the community catalyst across leaseholders,
                friends groups, environmental partners, and stewards already
                caring for Mission Bay. We unify those efforts, raise matching
                philanthropy, and help De Anza Natural and the broader 1994
                Master Plan vision move forward together.
              </p>
              <p>
                <Link href="/advocacy">See what&apos;s already happening →</Link>
              </p>
            </article>
            <article className="priority-card">
              <p className="priority-num">03</p>
              <h3>A Park With a Voice</h3>
              <p>
                A unified, independent voice for Mission Bay. A distinguished
                founding Board, the long-overdue Master Plan update, LCP
                re-certification, transparent two-way community engagement, free
                and low-cost public events, and youth leadership programs —
                making the park a place every San Diegan feels welcome and
                invested in.
              </p>
              <p>
                <Link href="/leadership">Founding Board interest →</Link>
              </p>
            </article>
          </div>
        </div>
      </section>

      <TrustFrame />

      <section className="section section-white" id="vision-2035-preview">
        <div className="container">
          <p className="section-kicker">Vision 2035</p>
          <h2 className="section-title">Making temporary paradise permanent.</h2>
          <p className="section-lede">
            In 1974, planners Kevin Lynch and Donald Appleyard published{" "}
            <em>Temporary Paradise?</em> — a powerful call to protect San
            Diego&apos;s extraordinary landscape before it was lost. Fifty years
            later, that warning remains urgent. By 2035 we aim to help transform
            Mission Bay into a world-class, climate-resilient, publicly-owned
            waterfront that delivers on the original promise — Central
            Park–level daily standards, constituent coordination, and a unified
            voice that treats Mission Bay as one living system.
          </p>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-year">2026</div>
              <p>
                Conservancy launch · recruiting founding Board · tax-exempt
                status pending (EIN 42-1904564)
              </p>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2027</div>
              <p>
                Updated Master Plan draft · De Anza Natural construction begins
              </p>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2028</div>
              <p>Master Plan adopted by City · LCP certification advanced</p>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2030</div>
              <p>
                First major wetland restoration complete · endowment reaches $10M
              </p>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2035</div>
              <p>
                Mission Bay recognized as a national model of resilient urban
                parkland
              </p>
            </div>
          </div>
          <p style={{ marginTop: "1.5rem" }}>
            <Link href="/about#vision-2035">Read Vision 2035 →</Link>
          </p>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <p className="section-kicker">Get involved</p>
          <h2 className="section-title">
            Whether you have time, expertise, or dollars — there&apos;s a place
            for you.
          </h2>
          <p className="section-lede">
            We are still recruiting a founding Board. Tax-exempt status is still
            pending. We have a clear vision, a proven partnership model, and the
            will to keep building. Join us — and allow Mission Bay Park to
            succeed.
          </p>
          <div className="card-grid">
            <article className="info-panel">
              <h3>Express interest in the founding Board</h3>
              <p>
                Civic leaders, attorneys, accountants, environmental experts, and
                experienced nonprofit board members — we need you on the founding
                team of 7–11 trustees.
              </p>
              <ButtonLink href="/leadership">Become a founding trustee →</ButtonLink>
            </article>
            <article className="info-panel">
              <h3>Join the Volunteer Task Force</h3>
              <p>
                Park cleanups. Restroom adoption support. Habitat restoration.
                Citizen science. Park stewardship. We&apos;ll match you to the
                work that matters most to you.
              </p>
              <ButtonLink href="/engage">Sign up to volunteer →</ButtonLink>
            </article>
            <article className="info-panel">
              <h3>Become a founding donor</h3>
              <p>
                Seed funding for legal & filing fees. Maintenance operations. De
                Anza Natural match. Community programming. Fund the work the City
                cannot.
              </p>
              <ButtonLink href="/donate">Give today →</ButtonLink>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container-narrow" style={{ textAlign: "center" }}>
          <p>
            The Mission Bay Park Conservancy is a citizen-led 501(c)(3) nonprofit
            founded in 2026. Tax-exempt status pending. We are actively
            recruiting a founding Board of Directors. Donations may be
            tax-deductible pending IRS determination.{" "}
            <Link href="/pr-launch">Read the launch press release →</Link>
          </p>
        </div>
      </section>
    </>
  );
}
