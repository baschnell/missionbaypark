import { ButtonLink, PageHero } from "@/components/ui";
import { mailto } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Become a Founding Donor",
  description:
    "Fund the seed work that makes everything else possible. Tiers from $250 to $25,000+.",
};

const TIERS = [
  {
    amount: "$250",
    name: "Founding Friend",
    blurb: "Get the work moving. The first dollars matter most.",
    perks: [
      "Founding Friend recognition",
      "Quarterly impact report",
      "Invitation to launch event",
    ],
  },
  {
    amount: "$1,000",
    name: "Founding Steward",
    blurb: "Fund a month of restroom-adoption supplies. Quietly transformative.",
    perks: [
      "All Founding Friend benefits",
      "Listed on launch materials (opt-in)",
      "Founder briefing call (group)",
    ],
  },
  {
    amount: "$5,000",
    name: "Founding Trustee Circle",
    blurb: "Cover the seed legal & filing fees in full. Unlock everything else.",
    perks: [
      "All previous benefits",
      "Direct line to leadership",
      "Named on transparency report",
      "Annual founder dinner invitation",
    ],
  },
  {
    amount: "$25,000+",
    name: "De Anza Natural Founder",
    blurb:
      "Anchor the philanthropic match for the De Anza Natural Phase 1 construction.",
    perks: [
      "All previous benefits",
      "Named on De Anza dedication",
      "Quarterly leadership briefings",
      "Site walk with founder",
    ],
  },
];

export default function DonatePage() {
  return (
    <>
      <PageHero
        crumb="Home / Become a Founding Donor"
        title="Fund the work"
        accent="the City cannot."
        accentClass="accent-sunset"
        lede="Founding donors fund the seed work that makes everything else possible — legal & filing fees, the first Volunteer Task Force operations, restroom adoption supplies, and the De Anza Natural match. Your gift force-multiplies through every volunteer hour, every adopted restroom, and every matching grant it unlocks."
      />

      <section className="section section-white">
        <div className="container">
          <p className="section-kicker">Why give now</p>
          <h2 className="section-title">
            The first dollars are the most important dollars.
          </h2>
          <p className="section-lede">
            Founding-donor support unlocks everything: it pays the legal fees
            that secure 501(c)(3) determination; it funds the first restroom
            adoptions; it provides the match required for major California Coastal
            Conservancy and foundation grants; and it pays for the unified-voice
            work in front of City Council, the Coastal Commission, and the public.
          </p>
          <blockquote className="quote">
            &ldquo;Private philanthropy and corporate partnerships will create a
            reliable revenue stream that supplements — never replaces — city
            resources.&rdquo;
          </blockquote>
          <p className="section-lede">
            We are still recruiting a founding Board. Tax-exempt status is still
            pending. We have a clear vision, a proven model, and the will to keep
            building. Founding donors are acknowledged in our materials, included
            in quarterly transparency reports, and have direct access to
            leadership.
          </p>

          <div className="tier-grid">
            {TIERS.map((tier) => (
              <article key={tier.name} className="tier-card">
                <p className="priority-num">{tier.amount}</p>
                <h3>{tier.name}</h3>
                <p>{tier.blurb}</p>
                <ul>
                  {tier.perks.map((perk) => (
                    <li key={perk}>{perk}</li>
                  ))}
                </ul>
                <ButtonLink
                  href={mailto(
                    `Founding donor — ${tier.name} (${tier.amount})`,
                    `I am interested in the ${tier.name} level (${tier.amount}).\n\nName:\nPreferred contact:\nNotes:`,
                  )}
                >
                  Give {tier.amount}
                </ButtonLink>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container card-grid">
          <article className="info-panel">
            <h3>One-time gift</h3>
            <p>
              Make a one-time founding gift. Contact us to arrange a wire, check,
              or stock transfer. Online payment processing is not yet available on
              this site.
            </p>
            <ButtonLink href={mailto("One-time founding gift")}>
              Arrange a gift
            </ButtonLink>
          </article>
          <article className="info-panel">
            <h3>Monthly giving</h3>
            <p>
              Become a recurring donor and provide sustaining monthly support.
            </p>
            <ButtonLink href="/recurring">Recurring Donor →</ButtonLink>
          </article>
          <article className="info-panel">
            <h3>Corporate partnerships</h3>
            <p>
              Brand alignment with San Diego&apos;s most beloved waterfront.
              Naming, sponsorship, employee volunteer programs.
            </p>
            <ButtonLink href={mailto("Corporate partnership inquiry")}>
              Talk with us
            </ButtonLink>
          </article>
          <article className="info-panel">
            <h3>Foundations & grants</h3>
            <p>
              National and regional foundations — we are happy to walk through our
              theory of change, logic model, and metrics in detail.
            </p>
            <ButtonLink href={mailto("Foundation / grant inquiry")}>
              Request materials
            </ButtonLink>
          </article>
        </div>
      </section>

      <section className="section section-white">
        <div className="container-narrow" style={{ textAlign: "center" }}>
          <h2 className="section-title" style={{ marginInline: "auto" }}>
            Allow Mission Bay Park to succeed.
          </h2>
          <p className="section-lede" style={{ marginInline: "auto" }}>
            The first dollars are the leverage every future dollar relies on.
          </p>
          <div className="cta-actions" style={{ justifyContent: "center" }}>
            <ButtonLink href={mailto("Founding donor interest")}>
              Become a founding donor
            </ButtonLink>
            <ButtonLink href="/recurring" variant="secondary">
              Recurring Donor
            </ButtonLink>
            <ButtonLink href="/leadership" variant="ghost">
              Founding Board interest
            </ButtonLink>
          </div>
          <p style={{ marginTop: "2rem", fontSize: "0.95rem", color: "#555" }}>
            Mission Bay Park Conservancy is a citizen-led 501(c)(3) nonprofit
            founded in 2026. Tax-exempt status pending. Donations may be
            tax-deductible pending IRS determination. Founding donors will receive
            a tax letter once tax-exempt status is confirmed. See also our{" "}
            <Link href="/privacy">Privacy Policy</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
