import Link from "next/link";
import { person } from "@/data/site";

export const metadata = {
    title: { absolute: `Page not found | ${person.name}` },
    robots: { index: false, follow: true },
};

export default function NotFound() {
    return (
        <main id="main-content" className="mx-auto flex min-h-svh max-w-[1360px] flex-col justify-center px-5 sm:px-6 lg:px-12">
            <p className="text-[12px] uppercase tracking-[0.12em] text-accent">404</p>
            <h1 className="mt-3 font-display text-[clamp(3rem,10vw,7rem)] font-semibold uppercase leading-[0.9] text-heading">
                Page not found
            </h1>
            <Link href="/" className="cta-text-link mt-10 inline-flex text-[15px] font-medium uppercase tracking-[0.06em] text-heading">
                <span className="cta-underline-label">Back to {person.name} →</span>
            </Link>
        </main>
    );
}