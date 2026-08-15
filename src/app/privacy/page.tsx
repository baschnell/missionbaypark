import { ButtonLink, PageHero } from "@/components/ui";
import { SITE } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Plain-language privacy policy for the Mission Bay Park Conservancy website.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        crumb="Home / Privacy Policy"
        title="A Policy In"
        accent="Plain Language."
        lede="What we collect, why we collect it, how long we keep it, and how to tell us to delete it. No dark patterns. No third-party trackers. No marketing database cooking in the background."
      />

      <section className="section section-white">
        <div className="container">
          <p className="notice">
            <strong>Last updated August 15, 2026.</strong> This policy describes
            the rebuilt missionbaypark.org site as shipped today: static/public
            pages, mailto-based contact forms, and no third-party analytics or
            payment processor.
          </p>

          <div className="card-grid" style={{ marginBottom: "2.5rem" }}>
            <article className="info-panel">
              <h3>01 · Minimum data</h3>
              <p>
                We only ask for what you choose to put in an email to us —
                typically name, email, and a short message about volunteering,
                giving, or board interest.
              </p>
            </article>
            <article className="info-panel">
              <h3>02 · No sales, no ads</h3>
              <p>
                We don&apos;t sell, rent, or trade your information. We don&apos;t
                run advertising. Ever.
              </p>
            </article>
            <article className="info-panel">
              <h3>03 · No tracking</h3>
              <p>
                No Google Analytics, no third-party cookies, no cross-site
                fingerprinting, no Ideas Board, and no embedded payment widgets on
                this site.
              </p>
            </article>
            <article className="info-panel">
              <h3>04 · Delete anytime</h3>
              <p>
                Email{" "}
                <a href={`mailto:${SITE.privacyEmail}`}>{SITE.privacyEmail}</a>{" "}
                and we&apos;ll delete what we hold within 30 days. No explanation
                required.
              </p>
            </article>
          </div>

          <div className="prose-report">
            <h2>01 · The short version</h2>
            <p>
              The Mission Bay Park Conservancy is a small, volunteer-led 501(c)(3)
              nonprofit (tax-exempt status pending; EIN {SITE.ein}). This website
              does not run an Ideas Board, does not use Supabase or Resend, and
              does not process donations online. Contact and interest forms open
              your email client to message {SITE.email}. Whatever you send by
              email is handled as ordinary organizational correspondence.
            </p>

            <h2>02 · What we collect</h2>
            <p>On this website itself:</p>
            <ul>
              <li>
                <strong>No account system.</strong> There is nothing to log into.
              </li>
              <li>
                <strong>No analytics SDK.</strong> We do not load Google Analytics
                or similar trackers.
              </li>
              <li>
                <strong>No payment data.</strong> Donor tiers and recurring giving
                are arranged by email, wire, check, or stock transfer offline.
                We never collect card numbers on this site.
              </li>
              <li>
                <strong>Mailto forms.</strong> Name, email, and message fields are
                assembled locally in your browser and placed into a mailto: link.
                That content is not submitted to our web servers.
              </li>
              <li>
                <strong>Standard server logs.</strong> Like most websites, the
                hosting provider may retain ordinary request logs (IP address,
                user agent, URL, timestamp) for security and reliability. We do
                not use those logs for marketing.
              </li>
            </ul>
            <p>
              If you email us, we receive whatever you include in that email. If
              you later become a donor offline, we keep donation records as
              required for nonprofit recordkeeping once tax-exempt status is
              confirmed.
            </p>

            <h2>03 · Who sees your information</h2>
            <ul>
              <li>
                Conservancy leadership handling volunteer, board, press, or donor
                correspondence.
              </li>
              <li>
                Our website host (for ordinary server logs), under their
                infrastructure privacy practices.
              </li>
              <li>
                Nobody else for commercial purposes. We don&apos;t sell, rent, or
                trade contact information.
              </li>
            </ul>

            <h2>04 · Retention</h2>
            <ul>
              <li>
                Email correspondence is kept as long as needed to respond and
                manage ongoing volunteer, board, or donor relationships, or until
                you ask us to delete it.
              </li>
              <li>
                Donation records (when gifts are received offline) are kept for at
                least seven years to comply with IRS recordkeeping expectations
                for 501(c)(3) organizations.
              </li>
              <li>Server logs are retained according to host defaults.</li>
            </ul>

            <h2>05 · Your rights</h2>
            <p>
              Regardless of where you live, you can ask us to see, correct,
              delete, or export the information we hold about you, and to stop
              outbound emails. California residents have CCPA/CPRA rights; we
              honor those requests for everyone. Because we do not sell or share
              personal information for cross-context behavioral advertising, there
              is nothing to opt out of on that axis — but we will confirm in
              writing if you ask.
            </p>

            <h2>06 · Cookies & children</h2>
            <p>
              This site does not set tracking cookies and does not use browser
              localStorage for voting or Ideas Board features. We do not knowingly
              collect personal information from children under 13 through this
              website. If you believe a child has emailed us personal information,
              contact {SITE.privacyEmail} and we will delete it.
            </p>

            <h2>07 · Changes</h2>
            <p>
              When we make material changes — for example, adding analytics, a
              payment processor, or hosted forms — we will update this policy and
              the &ldquo;last updated&rdquo; date above.
            </p>

            <h2>Questions or requests?</h2>
            <p>
              Email{" "}
              <a href={`mailto:${SITE.privacyEmail}`}>{SITE.privacyEmail}</a> for
              data requests, corrections, or anything you&apos;d like to ask about
              this policy. We respond to every message.
            </p>
            <div className="cta-actions">
              <ButtonLink href={`mailto:${SITE.privacyEmail}`}>
                Email Privacy Team
              </ButtonLink>
              <ButtonLink href="/engage" variant="secondary">
                Back to Engage
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
