import { ButtonLink, TrustFrame } from "@/components/ui";
import { RESTROOM_FACILITIES_13 } from "@/lib/facts";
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
          <p className="section-kicker">Visible project · FY2027 restrooms</p>
          <h2 className="section-title">
            Temporary reopen. Full-year care still missing.
          </h2>
          <p className="section-lede">
            On June 9, 2026, City Council unanimously adopted the FY2027 budget
            without restoring Mission Bay restroom cuts. Official Parks line
            items: close 13 Mission Bay restrooms (−5.68 GMW2, −$546,996) and
            reduce 7 Fiesta Island portables (−$17,640). Gloria signed June 10;
            the fiscal year began July 1. In early July, those 13 permanent
            restrooms closed and seven of fourteen Fiesta Island portables were
            removed.
          </p>
          <p className="section-lede">
            On August 12, Mayor Gloria, Council President Joe LaCava (D1), and
            Councilmember Jennifer Campbell (D2) announced a temporary restore.
            Parks began reopening the 13 named facilities on August 14 — funded
            with $200,000 only through December 31, 2026 ($100k Mayor/General Fund
            from a higher-than-expected state housing/homelessness grant; $50k
            CPPS each from D1 and D2). Mid-year budget review will decide whether
            they stay open January–June 2027. This is not a budget amendment and
            not full-fiscal-year funding. The seven Fiesta Island portables were
            not part of the August 12 action.
          </p>
          <p className="section-lede">
            Public reporting has used competing denominators for the Mission Bay
            count (13 of 28 vs 13 of 24). We name the thirteen facilities Parks
            began reopening:
          </p>
          <ul className="facility-list">
            {RESTROOM_FACILITIES_13.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
          <p className="section-lede" style={{ marginTop: "1.5rem" }}>
            The Conservancy advocated for keeping facilities open. The City —
            with D1, D2, and state-grant dollars — executed the temporary reopen.
            Durable care still needs partners: Conservancy-coordinated service, a
            Special Use Permit model like Forever Balboa Park (sought, not yet
            granted), and donors so amenities are not subject to cliff-edge
            funding.
          </p>
          <div className="cta-actions">
            <ButtonLink href="/progress">Read the dated log →</ButtonLink>
            <ButtonLink href={mailto("Restroom adoption interest")} variant="secondary">
              Help adopt a restroom
            </ButtonLink>
            <ButtonLink href="/engage" variant="ghost">
              Volunteer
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
                Volunteer Task Force, measurable cleanliness standards — working
                collaboratively with the City to protect essential restrooms and
                services at Mission Bay beyond temporary mid-year patches.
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
                <Link href="/advocacy">See advocacy priorities →</Link>
              </p>
            </article>
            <article className="priority-card">
              <p className="priority-num">03</p>
              <h3>A Park With a Voice</h3>
              <p>
                A unified, independent voice for Mission Bay. A distinguished
                founding Board still being recruited, the long-overdue Master Plan
                update, LCP re-certification, transparent community engagement,
                free and low-cost public events, and youth leadership programs —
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
                Ambition: updated Master Plan draft · De Anza Natural construction
                begins (aspirational — not a verified schedule)
              </p>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2028</div>
              <p>
                Ambition: Master Plan adopted by City · LCP certification advanced
              </p>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2030</div>
              <p>
                Ambition: first major wetland restoration complete · endowment
                reaches $10M
              </p>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2035</div>
              <p>
                Ambition: Mission Bay recognized as a national model of resilient
                urban parkland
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
            pending. No first restroom adoption has been announced; the Volunteer
            Task Force has not yet kicked off; a Special Use Permit is still
            sought. We have a clear vision, a proven partnership model, and the
            will to keep building. Join us — and allow Mission Bay Park to
            succeed.
          </p>
          <div className="card-grid">
            <article className="info-panel">
              <h3>Express interest in the founding Board</h3>
              <p>
                Civic leaders, attorneys, accountants, environmental experts, and
                experienced nonprofit board members — we need you on the founding
                team of 7–11 trustees. No public slate has been seated yet.
              </p>
              <ButtonLink href="/leadership">Become a founding trustee →</ButtonLink>
            </article>
            <article className="info-panel">
              <h3>Join the Volunteer Task Force</h3>
              <p>
                Park cleanups. Restroom adoption support. Habitat restoration.
                Citizen science. Park stewardship. Sign up now — we&apos;ll match
                you when the Task Force kicks off under a City partnership
                framework.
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
