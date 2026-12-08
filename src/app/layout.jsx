import { Barlow_Condensed, Instrument_Sans } from "next/font/google";
import "./globals.css";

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

export const metadata = {
  title: "Akshat Soni — Co-Founder & CEO, Bizleap",
  description:
    "Personal portfolio of Akshat Soni, Co-Founder & CEO of Bizleap. Focused on sales, marketing and business growth.",
  openGraph: {
    title: "Akshat Soni — Co-Founder & CEO, Bizleap",
    description:
      "Building Bizleap at the intersection of business, marketing and digital experiences.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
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
