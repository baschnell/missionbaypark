import { MailtoForm } from "@/components/MailtoForm";
import { ButtonLink, PageHero } from "@/components/ui";
import { mailto } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Engage & Volunteer",
  description:
    "Volunteer Task Force, restroom adoption, and Special Use Permit partnership with the City of San Diego.",
};

export default function EngagePage() {
  return (
    <>
      <PageHero
        crumb="Home / Engage & Volunteer"
        title="Roll up"
        accent="your sleeves."
        accentClass="accent-sunset"
        lede="Volunteer Task Force sign-ups are open. Whether you have one Saturday a month or one hour a week, we'll match you to work that delivers visible impact — protecting restrooms and caring for Mission Bay. The Task Force itself has not yet kicked off; a City Special Use Permit is still sought, not granted."
        actions={
          <>
            <ButtonLink href="#signup">Sign up</ButtonLink>
            <ButtonLink href={mailto("Restroom sponsorship interest")} variant="secondary">
              Sponsor a restroom
            </ButtonLink>
          </>
        }
      />

      <section className="section section-white">
        <div className="container">
          <p className="section-kicker">How adoption works</p>
          <h2 className="section-title">One restroom. One sponsor. Daily standards.</h2>
          <p className="section-lede">
            With the City&apos;s support, we will help protect Mission Bay
            restrooms beyond temporary mid-year patches — whether that&apos;s
            raising funds for supplies so restrooms can remain open on peak days,
            or providing contract cleaning services where the City budget falls
            short. Much like Forever Balboa Park and the La Jolla Coast
            Conservancy, we will seek a partnership with the City — a Special Use
            Permit to maintain where they cannot. As of August 2026 that permit
            has not been granted; no first restroom adoption has been announced.
          </p>
          <p className="section-lede">
            Each adopted restroom is paired with a sponsoring donor and a
            Conservancy-coordinated service agreement with the City. Daily
            cleaning is performed by City staff or a contracted cleaning service
            — funded by the donor&apos;s gift, never by volunteer labor. The
            Conservancy handles the partnership agreement, the contracting and
            oversight of supplemental services, and weekly condition reporting
            back to donors and the public.
          </p>
          <p>
            We publish weekly condition reports for every adopted facility. If
            something is broken, you&apos;ll know. If something improves,
            you&apos;ll see it. This is what back-to-basics looks like.
          </p>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <p className="section-kicker">How it works with the City</p>
          <h2 className="section-title">
            A Special Use Permit, the Forever Balboa Park model.
          </h2>
          <p className="section-lede">
            The Conservancy will pursue and operate under a Special Use Permit
            with the City of San Diego — the same legal framework Forever Balboa
            Park and the La Jolla Coastal Conservancy have used since January
            2024 to run volunteer maintenance and beautification work across
            Balboa Park. The City keeps responsibility for the heavy work;
            volunteers handle the day-to-day care that keeps facilities open and
            welcoming. Every volunteer trained, every project pre-approved, every
            result reported.
          </p>
          <div className="card-grid">
            <article className="info-panel">
              <h3>Pre-approved projects</h3>
              <p>
                Every cleanup, planting, painting, or repair is coordinated with
                Parks & Recreation in advance. The Conservancy handles training,
                scheduling, and supervision; the City provides oversight and
                approval.
              </p>
            </article>
            <article className="info-panel">
              <h3>Monthly coordination & reporting</h3>
              <p>
                Parks & Recreation staff and Conservancy leadership meet monthly.
                Weekly cleanliness reports, monthly project summaries, and annual
                hour tallies — all open to the public.
              </p>
            </article>
            <article className="info-panel">
              <h3>The City retains the heavy work</h3>
              <p>
                Major plumbing, electrical, structural repair, hazardous
                materials, and ADA compliance all stay with City staff. We
                supplement, never replace.
              </p>
            </article>
          </div>
          <p style={{ marginTop: "1.5rem", maxWidth: "70ch" }}>
            What volunteers can do under this kind of permit: trash and debris
            removal, exterior power washing, exterior paint touch-ups, basic
            landscape work (pruning, weeding, mulching, planting), basic
            irrigation maintenance, walkway and concrete repair in approved
            areas, signage, condition reporting, visitor services, and
            educational tours. Restroom cleaning is performed by City staff or
            contracted services — not by volunteers.
          </p>
        </div>
      </section>

      <section className="section section-white" id="signup">
        <div className="container">
          <p className="section-kicker">Sign up</p>
          <h2 className="section-title">
            We&apos;ll match you to the right role.
          </h2>
          <p className="section-lede">
            Tell us a little about yourself and what kind of work fits your life.
            We&apos;ll be in touch within a week with a specific opportunity. No
            bureaucracy. No mailing-list spam. Just real volunteer work,
            operating under our Special Use Permit framework with the City.
          </p>
          <MailtoForm
            subjectPrefix="Volunteer Task Force signup"
            submitLabel="Sign me up"
            fields={[
              { name: "name", label: "Name", required: true },
              { name: "email", label: "Email", type: "email", required: true },
              {
                name: "interest",
                label: "Where would you like to start?",
                type: "select",
                required: true,
                options: [
                  {
                    value: "Adopt a Restroom",
                    label: "Adopt a Restroom (protect remaining facilities)",
                  },
                  {
                    value: "Volunteer Task Force",
                    label: "Volunteer Task Force & Park Stewards",
                  },
                  {
                    value: "Habitat Restoration",
                    label: "Habitat Restoration & Citizen Science",
                  },
                  {
                    value: "Education & Youth",
                    label: "Educational Tours & Youth Mentoring",
                  },
                  {
                    value: "Events & Storytelling",
                    label: "Events, Programs & Storytelling",
                  },
                  {
                    value: "Not sure",
                    label: "I'm not sure — help me figure it out",
                  },
                ],
              },
              {
                name: "why",
                label: "What matters most to you about Mission Bay? (optional)",
                type: "textarea",
              },
            ]}
          />
        </div>
      </section>
    </>
  );
}
