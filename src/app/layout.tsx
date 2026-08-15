import type { Metadata } from "next";
import { Bebas_Neue, DM_Mono, DM_Sans } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { StatusBanner } from "@/components/StatusBanner";
import { SITE } from "@/lib/site";
import "./globals.css";

const display = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display-face",
  display: "swap",
});

const sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body-face",
  display: "swap",
});

const mono = DM_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-mono-face",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Community Catalyst. A Clean, Safe Park.`,
    template: `%s — ${SITE.name}`,
  },
  description:
    "Citizen-led nonprofit founded in 2026 to help San Diego deliver on the Mission Bay Park Master Plan. Recruiting a founding Board. Tax-exempt status pending.",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: SITE.name,
    description:
      "For the Park. By the People. A community catalyst for Mission Bay Park.",
    url: SITE.url,
    siteName: SITE.name,
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <body>
        <Header />
        <StatusBanner />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
