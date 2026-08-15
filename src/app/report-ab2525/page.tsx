import { ButtonLink, PageHero } from "@/components/ui";
import { meta, sections } from "@/content/ab2525";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: meta.title,
  description: meta.subtitle,
};

export default function Ab2525Page() {
  return (
    <>
      <PageHero
        crumb={`All Press & Research · ${meta.date}`}
        title={meta.title}
        accentClass="accent-ocean"
        lede={meta.subtitle}
      />
      <section className="section section-white">
        <div className="container prose-report">
          <p className="notice">{meta.historicalNote}</p>
          {sections.map((section) => (
            <section key={section.id} id={section.id}>
              <h2>{section.heading}</h2>
              <div dangerouslySetInnerHTML={{ __html: section.bodyHtml }} />
            </section>
          ))}
          <div className="cta-actions" style={{ marginTop: "2.5rem" }}>
            <ButtonLink href="/press">← Back to Press</ButtonLink>
            <ButtonLink href="/report-budget-trajectory" variant="secondary">
              Budget Trajectory Report →
            </ButtonLink>
            <ButtonLink href="/progress" variant="ghost">
              Progress log
            </ButtonLink>
          </div>
          <p style={{ marginTop: "1.5rem" }}>
            Press inquiries:{" "}
            <a href="mailto:press@missionbaypark.org">press@missionbaypark.org</a>
            . See also{" "}
            <Link href="/privacy">Privacy</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
