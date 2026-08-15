export const SITE = {
  name: "Mission Bay Park Conservancy",
  shortName: "MBPC",
  tagline: "For the Park. By the People.",
  url: "https://www.missionbaypark.org",
  email: "info@missionbaypark.org",
  pressEmail: "press@missionbaypark.org",
  privacyEmail: "privacy@missionbaypark.org",
  ein: "42-1904564",
  founded: 2026,
  twitter: "https://x.com/mbayparkorg",
  instagram: "https://instagram.com/mbayparkorg",
  founder: {
    name: "Bradley Schnell",
    role: "Founder",
    business: "Mission Bay Beach Club",
  },
} as const;

export const NAV_PRIMARY: {
  href: string;
  label: string;
  primary?: boolean;
}[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/engage", label: "Engage" },
  { href: "/progress", label: "Progress" },
  { href: "/press", label: "Press" },
  { href: "/leadership", label: "Leadership" },
  { href: "/advocacy", label: "Advocacy" },
  { href: "/donate", label: "Donate", primary: true },
];

export const FOOTER_LINKS = [
  { href: "/about", label: "About" },
  { href: "/engage", label: "Engage & Volunteer" },
  { href: "/progress", label: "Progress" },
  { href: "/press", label: "Press" },
  { href: "/donate", label: "Founding Donor" },
  { href: "/recurring", label: "Recurring Donor" },
  { href: "/leadership", label: "Leadership" },
  { href: "/advocacy", label: "Master Plan & Advocacy" },
  { href: "/privacy", label: "Privacy" },
] as const;

export function mailto(
  subject: string,
  body?: string,
  to: string = SITE.email,
): string {
  const params = new URLSearchParams();
  params.set("subject", subject);
  if (body) params.set("body", body);
  return `mailto:${to}?${params.toString()}`;
}

export const TRUST_TIMELINE = [
  {
    year: "1945",
    text: "State tidelands conveyance — in trust for navigation, fisheries, recreation, and visitor-serving uses.",
  },
  {
    year: "1962",
    text: "San Diego Ordinance O-8628 — perpetual public-park dedication.",
  },
  {
    year: "1987",
    text: "Charter §55 (Proposition D) — voter-approved 25% commercial-use cap, public-supporting purposes only.",
  },
] as const;

export const TRUST_CLOSING =
  "That trust is the frame. Every decision about Mission Bay — leases, restoration, public access, capital investment — must serve those public-trust purposes and the people they were dedicated to. It is not surplus land. It is not a site for housing. It is not a commercial portfolio. It is a public park, held for everyone, forever.";
