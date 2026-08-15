import Link from "next/link";
import { Logo } from "./Logo";
import { FOOTER_LINKS, SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo variant="dark" />
          <p className="footer-tagline">{SITE.tagline}</p>
          <p className="footer-blurb">
            A citizen-led nonprofit founded in {SITE.founded} to help San Diego
            deliver on the Mission Bay Park Master Plan — private capacity
            alongside public ownership.
          </p>
        </div>
        <div>
          <h2 className="footer-heading">Explore</h2>
          <ul className="footer-list">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="footer-heading">Contact</h2>
          <ul className="footer-list">
            <li>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
            <li>
              <a href={SITE.twitter} rel="noopener noreferrer" target="_blank">
                x.com/mbayparkorg
              </a>
            </li>
            <li>
              <a
                href={SITE.instagram}
                rel="noopener noreferrer"
                target="_blank"
              >
                instagram.com/mbayparkorg
              </a>
            </li>
            <li>EIN {SITE.ein}</li>
            <li>501(c)(3) status pending</li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>
          © {new Date().getFullYear()} {SITE.name}. For the Park. By the People.
        </p>
      </div>
    </footer>
  );
}
