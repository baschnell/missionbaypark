import { ButtonLink, PageHero } from "@/components/ui";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Master Plan & Advocacy",
  description:
    "A unified independent voice for Mission Bay Park — Master Plan update, De Anza Natural, and public trust.",
};

export default function AdvocacyPage() {
  return (
    <>
      <PageHero
        crumb="Home / Master Plan & Advocacy"
        title="A unified independent voice"
        accent="for Mission Bay Park."
        accentClass="accent-ocean"
        lede="A 30-year-old Master Plan. A De Anza Natural project waiting on shovels. A Coastal Resilience Master Plan that demands action. We are leading a comprehensive update — one that treats Mission Bay as one living system — and we are making sure the park has a voice that cannot be ignored or relegated."
      />

      <section className="section section-white">
        <div className="container">
          <p className="section-lede">
            The Conservancy&apos;s first job is to be that voice. To pull together
            leaseholders, dog walkers, sailors, families, environmentalists, and
            visitors behind a shared, credible plan. To show up at City Council
            and Coastal Commission with data, not noise. To advocate for what San
            Diegans actually care about: clean restrooms, safe pathways, restored
            wetlands, and a park that delivers on the promise of the 1994 Master
            Plan.
          </p>
          <blockquote className="quote">
            &ldquo;We need a unified voice so that Mission Bay is not ignored or
            relegated.&rdquo;
          </blockquote>
          <div className="stat-row">
            <div className="stat">
              <strong>4,235</strong>
              Acres of public waterfront stewarded by the people of San Diego.
            </div>
            <div className="stat">
              <strong>30+</strong>
              Years since the last comprehensive Master Plan update (1994).
            </div>
            <div className="stat">
              <strong>3 yrs</strong>
              Mission Bay operations appeared in three straight budget reduction
              proposals — FY27 was the largest yet.{" "}
              <Link href="/report-budget-trajectory">See the budget report ›</Link>
            </div>
          </div>
          <p className="section-lede">
            This is an open process. Published drafts. Public comment.
            Cross-sector working groups. Direct alignment with the 2025 Coastal
            Resilience Master Plan. Our target remains a fully integrated plan
            adopted by 2028 — in time for De Anza Natural construction if that
            schedule holds. As of August 2026, no verified City or California
            Coastal Commission action on De Anza Natural / the related LCP
            amendment has been logged after May 2026: Council adopted De Anza
            Natural May 14, 2024; CCC received LCP-6-SAN-24-0037-3 on Sep 10,
            2024; a 2025 non-filing letter said the package was not complete. Do
            not treat radio commentary as a hearing outcome or certification.
          </p>
          <p className="section-lede">
            An updated Master Plan also returns local control: the 1994 plan
            effectively serves as Mission Bay&apos;s Local Coastal Program (LCP).
            Re-certifying the updated plan as the LCP means day-to-day permit
            authority can move at the speed San Diegans deserve.
          </p>

          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-year">2026</div>
              <p>
                Conservancy launches · recruiting founding Board · tax-exempt
                status pending · public input opens
              </p>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2027</div>
              <p>
                Ambition: updated Master Plan draft · community comment ·
                stakeholder coalition · De Anza Natural construction begins
                (aspirational — not a verified City/CCC schedule)
              </p>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2028</div>
              <p>
                Ambition: updated Master Plan formally adopted by City ·
                re-certified as the LCP · recreation, nature, and commerce
                reinforcing each other as one living system
              </p>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2030–35</div>
              <p>
                Ambition: coordinated investment strategy · adaptive management
                operational · Mission Bay recognized as a national model of
                community-led, resilient urban parkland
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <p className="section-kicker">De Anza Natural</p>
          <h2 className="section-title">Let&apos;s get it built.</h2>
          <p className="section-lede">
            De Anza Natural is the once-in-a-generation chance to restore
            wetlands, rebuild living shorelines, and put nature-based
            infrastructure in place to protect the bay against sea-level rise.
            The plan exists. The science is settled. The legal framework is
            moving. What it has not had — until now — is a single organizational
            champion coordinating the philanthropic match, the volunteer base, the
            public storytelling, and the multi-agency follow-through it takes to
            turn a plan into ground broken.
          </p>
          <div className="card-grid">
            <article className="info-panel">
              <h3>Multi-agency review</h3>
              <p>
                Coastal Commission, California Department of Fish & Wildlife, US
                Fish & Wildlife, Regional Water Quality Control Board, the City of
                San Diego — each phase needs alignment. Even uncontested projects
                move on multi-year clocks.
              </p>
            </article>
            <article className="info-panel">
              <h3>Match-required funding</h3>
              <p>
                The California Coastal Conservancy and major climate foundations
                release grant dollars only when private philanthropic match is in
                hand. Without an organized 501(c)(3) running the philanthropic
                side, that match does not materialize and grant timelines slip.
              </p>
            </article>
            <article className="info-panel">
              <h3>Master Plan amendment</h3>
              <p>
                The full scope of De Anza Natural depends on Master Plan
                amendments to authorize new uses and lease activity. The 1994 plan
                is overdue for an update; De Anza components advance on a track
                that depends on that update keeping pace.
              </p>
            </article>
            <article className="info-panel">
              <h3>Capital competing with operations</h3>
              <p>
                San Diego&apos;s General Fund is under structural pressure. Capital
                projects compete with day-to-day operations for the same
                constrained dollars. Without external philanthropic match, De Anza
                Natural is asked to win a contest it should never have to enter.
              </p>
            </article>
          </div>

          <div className="stat-row">
            <div className="stat">
              <strong>200+</strong>
              Acres of restored wetlands by 2035
            </div>
            <div className="stat">
              <strong>$2–4M</strong>
              Phase 1 private match (3 years)
            </div>
            <div className="stat">
              <strong>80+</strong>
              Ambition: acres of restoration underway by 2027 (aspirational)
            </div>
            <div className="stat">
              <strong>30%</strong>
              Of California&apos;s birds use the Pacific Flyway
            </div>
          </div>

          <div className="cta-actions">
            <ButtonLink href="/donate">Fund De Anza Natural</ButtonLink>
            <ButtonLink href="/engage" variant="secondary">
              Volunteer for the Habitat Team
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container card-grid">
          <article className="info-panel">
            <h3>What we are doing now</h3>
            <ul>
              <li>Recruiting a distinguished founding Board of 7–11 trustees</li>
              <li>Filing 501(c)(3) tax-exempt application</li>
              <li>Establishing bylaws, governance, and conflict-of-interest policies</li>
              <li>Building a Governance & Nominating Committee</li>
              <li>Securing pro-bono legal, financial, and nonprofit expertise</li>
              <li>Publishing strategic priorities and dated progress</li>
            </ul>
          </article>
          <article className="info-panel">
            <h3>What you can expect from us</h3>
            <ul>
              <li>Public ownership of the park is non-negotiable</li>
              <li>Private funds supplement — never replace — city resources</li>
              <li>Quarterly transparency reports</li>
              <li>Open community-comment processes on Master Plan</li>
              <li>Performance metrics published and tracked publicly</li>
              <li>A clear, current statement of where we are and what we need</li>
            </ul>
          </article>
        </div>
        <div className="container" style={{ marginTop: "2rem" }}>
          <div className="cta-actions">
            <ButtonLink href="/leadership">Founding Board interest</ButtonLink>
            <ButtonLink href="/engage" variant="secondary">
              Volunteer Task Force
            </ButtonLink>
            <ButtonLink href="/donate" variant="ghost">
              Become a founding donor
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
