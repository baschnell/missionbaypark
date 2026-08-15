import { MailtoForm } from "@/components/MailtoForm";
import { ButtonLink, PageHero } from "@/components/ui";
import { mailto } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Leadership & Founding Board",
  description:
    "Recruiting a founding Board of 7–11 trustees. Bradley Schnell, Founder.",
};

const SEATS = [
  {
    seat: "Seat 01 · Chair",
    title: "Founding Chair",
    text: "Civic stature. Public-sector relationships. Comfortable with media. Sets meeting rhythm and represents the Conservancy in San Diego.",
  },
  {
    seat: "Seat 02 · Treasurer",
    title: "CPA or finance veteran",
    text: "Stand up the books, oversee audit, design financial transparency reports. Comfortable with nonprofit accounting.",
  },
  {
    seat: "Seat 03 · Secretary",
    title: "Nonprofit-experienced attorney",
    text: "Bylaws, governance, conflict-of-interest, minute-keeping. Pro-bono counsel on 501(c)(3) filing welcome.",
  },
  {
    seat: "Seat 04",
    title: "Environmental expert",
    text: "Wetlands, coastal resilience, or biology background. Helps shape our De Anza Natural and Coastal Resilience positions.",
  },
  {
    seat: "Seat 05",
    title: "Master Plan / urban-planning voice",
    text: "Experience leading or contributing to a major plan update. Coastal Commission familiarity a plus.",
  },
  {
    seat: "Seat 06",
    title: "Business / leasehold voice",
    text: "Park-adjacent business owner or operator. Connects the Conservancy to the working economy of the bay.",
  },
  {
    seat: "Seat 07",
    title: "Community / youth-programs leader",
    text: "Organizing experience. Track record of engaging diverse community groups and underrepresented neighborhoods.",
  },
  {
    seat: "Seats 08–11",
    title: "At-large trustees",
    text: "Resident voices, philanthropic leaders, communications professionals, additional environmental or legal expertise.",
  },
];

export default function LeadershipPage() {
  return (
    <>
      <PageHero
        crumb="Home / Leadership & Founding Board"
        title="Help us seat the"
        accent="founding board."
        accentClass="accent-ocean"
        lede="We are still recruiting a distinguished founding Board of Directors (7–11 trustees) of residents, civic leaders, environmental experts, and business voices. Civic leaders, attorneys, accountants, and experienced nonprofit board members — if you care deeply about Mission Bay, we need you on the founding team."
        actions={
          <>
            <ButtonLink href="#interest">Express interest</ButtonLink>
            <ButtonLink href={mailto("Pro-bono expertise offer")} variant="secondary">
              Offer pro-bono expertise
            </ButtonLink>
          </>
        }
      />

      <section className="section section-white">
        <div className="container">
          <p className="section-kicker">Open call · Founding Board</p>
          <h2 className="section-title">7–11 trustees. One unified voice.</h2>
          <p className="section-lede">
            The founding Board is the most consequential thing we will assemble
            this year. The trustees we seat now will set the standards, write the
            bylaws, approve the strategic plan, and decide what kind of
            organization the Conservancy becomes. Strong governance from day one
            is non-negotiable.
          </p>
          <p className="section-lede">
            We are looking for people who will show up, push back, and fund-raise.
            People who understand that the park belongs to the public and that our
            job is to be a community catalyst — not to take it over.
          </p>

          <div className="card-grid">
            {SEATS.map((seat) => (
              <article key={seat.seat} className="info-panel">
                <p className="section-kicker">{seat.seat}</p>
                <h3>{seat.title}</h3>
                <p>{seat.text}</p>
              </article>
            ))}
          </div>

          <div className="card-grid" style={{ marginTop: "2rem" }}>
            <article className="info-panel">
              <h3>Time commitment</h3>
              <ul>
                <li>Quarterly board meetings (4 / year, ~2 hrs each)</li>
                <li>Committee work (~3 hrs / month)</li>
                <li>Two public-facing events / year</li>
                <li>Two-year initial term · renewable</li>
                <li>Stand for re-election with term limits</li>
              </ul>
            </article>
            <article className="info-panel">
              <h3>Give-or-get expectation</h3>
              <ul>
                <li>
                  Personal financial contribution (any amount, must be meaningful
                  to the trustee)
                </li>
                <li>Identify and connect 3+ prospects per year</li>
                <li>Help recruit volunteers and members</li>
                <li>Show up publicly — this is the unified voice</li>
                <li>Adhere to conflict-of-interest policy</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container-narrow">
          <p className="section-kicker">Founder</p>
          <h2 className="section-title">Bradley Schnell</h2>
          <p className="section-lede">
            Bradley is a San Diego business leader and the owner of Mission Bay
            Beach Club. He sees what works in this park — and what doesn&apos;t —
            every single day, from the perspective of a leaseholder, employer, and
            neighbor. As a leaseholder, Bradley will recuse himself from any
            Conservancy decisions involving his business interests at Mission Bay
            Beach Club, consistent with the conflict-of-interest policy the
            founding Board will adopt.
          </p>
          <blockquote className="quote">
            &ldquo;This park is important to me, to my business, to my customers,
            and to all of San Diego. Lease revenues from Mission Bay have helped
            fund broader City priorities while day-to-day maintenance here has
            accumulated deferred needs. We need a unified voice so that Mission
            Bay is not ignored or relegated.&rdquo;
          </blockquote>
          <p>
            Bradley will serve as Founder and a founding trustee, but the
            Conservancy is being built so that no single person — including the
            founder — can speak for it alone. The founding Board is what makes the
            unified voice real. He is currently the only named Conservancy
            leader; additional trustees have not yet been seated. A July 2026
            op-ed byline describing him as “board chair” is a self-description,
            not evidence of a seated public Board slate.
          </p>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <p className="section-kicker">Pro-bono</p>
          <h2 className="section-title">Expertise we need now.</h2>
          <div className="card-grid">
            <article className="info-panel">
              <h3>Pro-bono legal</h3>
              <p>
                501(c)(3) formation, bylaws, City special-use permit, and Coastal
                Commission engagement.
              </p>
            </article>
            <article className="info-panel">
              <h3>Pro-bono accounting</h3>
              <p>
                Initial books setup, audit prep, internal controls, and public
                transparency reporting.
              </p>
            </article>
            <article className="info-panel">
              <h3>Pro-bono nonprofit ops</h3>
              <p>
                Veterans of Central Park Conservancy, Forever Balboa Park, Trust
                for Public Land, or similar.
              </p>
            </article>
            <article className="info-panel">
              <h3>Pro-bono communications</h3>
              <p>
                Storytelling, media relations, and digital outreach to San Diegans
                who haven&apos;t heard of us yet.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-cream" id="interest">
        <div className="container">
          <p className="section-kicker">Step forward</p>
          <h2 className="section-title">If this is you, tell us.</h2>
          <p className="section-lede">
            We are not looking for résumés. We are looking for people who care.
            Tell us a little about why Mission Bay matters to you, and what
            you&apos;d contribute as a founding trustee or pro-bono expert. We
            will respond within a week.
          </p>
          <MailtoForm
            subjectPrefix="Founding Board interest"
            submitLabel="Express interest"
            fields={[
              { name: "name", label: "Name", required: true },
              { name: "email", label: "Email", type: "email", required: true },
              {
                name: "role",
                label: "Interest",
                type: "select",
                required: true,
                options: [
                  { value: "Founding trustee", label: "Founding trustee" },
                  { value: "Pro-bono legal", label: "Pro-bono legal" },
                  { value: "Pro-bono accounting", label: "Pro-bono accounting" },
                  { value: "Pro-bono nonprofit ops", label: "Pro-bono nonprofit ops" },
                  {
                    value: "Pro-bono communications",
                    label: "Pro-bono communications",
                  },
                ],
              },
              {
                name: "why",
                label: "Why Mission Bay matters to you",
                type: "textarea",
                required: true,
              },
            ]}
          />
          <p style={{ marginTop: "2rem", color: "#555" }}>
            The Mission Bay Park Conservancy is a citizen-led 501(c)(3) nonprofit
            founded in 2026. Tax-exempt status pending. We do not yet have a
            governing board. We are actively recruiting a founding Board of
            Directors of 7–11 trustees.
          </p>
        </div>
      </section>
    </>
  );
}
