import { ButtonLink, PageHero } from "@/components/ui";
import { headlineStats, meta, sections } from "@/content/budget-trajectory";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: meta.title,
  description: meta.subtitle,
};

export default function BudgetTrajectoryPage() {
  return (
    <>
      <PageHero
        crumb={`Conservancy Report · ${meta.date}`}
        title="Three Years of Pressure."
        accent="Time to Step Up."
        accentClass="accent-sunset"
        lede={meta.subtitle}
      />
      <section className="section section-white">
        <div className="container">
          <p className="notice">{meta.historicalNote}</p>
          <div className="stat-row">
            {headlineStats.map((stat) => (
              <div key={stat.label} className="stat">
                <strong>{stat.value}</strong>
                {stat.label}
                {stat.note ? (
                  <span style={{ display: "block", color: "#555", marginTop: "0.35rem" }}>
                    {stat.note}
                  </span>
                ) : null}
              </div>
            ))}
          </div>
          <div className="prose-report">
            {sections.map((section) => (
              <section key={section.id} id={section.id}>
                <h2>{section.heading}</h2>
                <div dangerouslySetInnerHTML={{ __html: section.bodyHtml }} />
              </section>
            ))}
          </div>
          <div className="cta-actions" style={{ marginTop: "2.5rem" }}>
            <ButtonLink href="/press">← Back to Press</ButtonLink>
            <ButtonLink href="/donate" variant="secondary">
              Become a Founder
            </ButtonLink>
            <ButtonLink href="/progress" variant="ghost">
              Progress log
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
