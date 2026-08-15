import { ButtonLink, PageHero } from "@/components/ui";
import { mailto } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Recurring Donor",
  description:
    "Monthly support tiers from $10 to $100. Steady is what changes a park.",
};

const TIERS = [
  {
    amount: "$10 / month",
    name: "Get involved at any income",
    blurb: "The on-ramp tier. Built so anyone can show up.",
    perks: [
      "Founding recurring-donor digital badge",
      "Monthly newsletter",
      "Volunteer event priority",
      "Cancel anytime",
    ],
  },
  {
    amount: "$25 / month",
    name: "The sustaining-donor core",
    blurb:
      "The tier that scales the operation. Funds a week of restroom-adoption supplies every month.",
    perks: [
      "Everything in the $10 tier",
      "Quarterly impact report",
      "Recurring-donor walks & events",
      "Founding Donor listing (opt-in)",
      "Annual recurring-donor meeting invitation",
    ],
  },
  {
    amount: "$50 / month",
    name: "Fund the habitat work",
    blurb:
      "Directs proceeds toward De Anza Natural and the citizen-science program.",
    perks: [
      "Everything in the $25 tier",
      "De Anza Natural site walks",
      "Listed on the Wetland Wall",
      "Habitat Restoration Team priority",
    ],
  },
  {
    amount: "$100 / month",
    name: "For deep supporters",
    blurb: "Lead-tier monthly support. Fully funds a restroom-adoption shift each week.",
    perks: [
      "Everything in the $50 tier",
      "Founder briefing call (group)",
      "Recurring-donor event preview access",
      "Annual donor dinner invitation",
    ],
  },
];

export default function RecurringPage() {
  return (
    <>
      <PageHero
        crumb="Home / Recurring Donor"
        title="Become a"
        accent="Recurring Donor."
        lede="Monthly support is the steadiest, most powerful kind. By 2035 we are aiming for 2,000+ recurring donors. We start with you."
      />

      <section className="section section-white">
        <div className="container">
          <p className="section-kicker">Why monthly</p>
          <h2 className="section-title">Steady is what changes a park.</h2>
          <p className="section-lede">
            One-time gifts pay for projects. Monthly giving pays for operations.
            Monthly is also what foundations and grants look at when they decide
            if we are a serious operation. The number of sustaining recurring
            donors is one of the strongest signals an organization can produce.
          </p>
          <div className="stat-row">
            <div className="stat">
              <strong>2,000+</strong>
              Recurring donors — our 2035 target.
            </div>
            <div className="stat">
              <strong>5,000+</strong>
              Annual volunteers by 2035 — recruited largely from recurring donors.
            </div>
            <div className="stat">
              <strong>100+</strong>
              Free or low-cost public events / year by 2030.
            </div>
          </div>

          <div className="tier-grid" style={{ marginTop: "2rem" }}>
            {TIERS.map((tier) => (
              <article key={tier.amount} className="tier-card">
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
                    `Recurring donor — ${tier.amount}`,
                    `I would like to become a recurring donor at ${tier.amount}.\n\nName:\nPreferred contact:\nNotes:`,
                  )}
                >
                  Become a {tier.amount} donor
                </ButtonLink>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container-narrow" style={{ textAlign: "center" }}>
          <h2 className="section-title" style={{ marginInline: "auto" }}>
            Become a recurring donor.
          </h2>
          <p className="section-lede" style={{ marginInline: "auto" }}>
            Cancel anytime. Tax letter once 501(c)(3) status is confirmed. Online
            payment processing is not yet available — we arrange monthly giving by
            email for now.
          </p>
          <ButtonLink href={mailto("Recurring donor signup")}>
            Sign me up monthly
          </ButtonLink>
          <p style={{ marginTop: "2rem", fontSize: "0.95rem", color: "#555" }}>
            Mission Bay Park Conservancy is a citizen-led 501(c)(3) nonprofit
            founded in 2026. Tax-exempt status pending. Recurring donations may be
            tax-deductible pending IRS determination.
          </p>
        </div>
      </section>
    </>
  );
}
