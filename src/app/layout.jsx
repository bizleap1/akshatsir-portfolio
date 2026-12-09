import { Barlow_Condensed, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { SITE_URL, images, person, summary } from "@/data/site";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const defaultTitle = `${person.name} – Co-Founder & CEO, ${person.company} | ${person.city}`;

/** Site-wide defaults. Each page overrides title, description and canonical. */
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: defaultTitle, template: `%s | ${person.name}` },
  description: summary.short,
  applicationName: person.name,
  authors: [{ name: person.name, url: SITE_URL }],
  creator: person.name,
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: person.name,
    title: defaultTitle,
    description: summary.short,
    url: "/",
    images: [{ url: images.og, width: images.ogWidth, height: images.ogHeight, alt: `${person.name}, ${person.jobTitle} of ${person.company}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: summary.short,
    images: [images.og],
  },
};

export const viewport = {
  themeColor: "#050505",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en-IN"
      className={`${barlowCondensed.variable} ${instrumentSans.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#050505] font-sans text-[#F4F1EB]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-[#F4F1EB] focus:px-4 focus:py-2.5 focus:text-xs focus:font-medium focus:uppercase focus:tracking-[0.08em] focus:text-[#050505] focus:outline-2 focus:outline-offset-2 focus:outline-[#E5A900]"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}