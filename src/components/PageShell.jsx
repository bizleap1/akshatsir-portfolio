import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Contact from "@/components/sections/Contact";

/** Layout for inner pages (/about/, /speaking/, /case-studies/): nav, breadcrumb, content, contact, footer. */
export default function PageShell({ crumbs, children }) {
    return (
        <div className="relative flex min-h-svh flex-col bg-[#050505] text-[#F4F1EB]">
            <Navbar />
            <main id="main-content" className="flex-1">
                <div className="mx-auto max-w-[1360px] px-5 pt-28 sm:px-6 lg:px-12 lg:pt-40">
                    <nav aria-label="Breadcrumb" className="mb-8 text-[12px] uppercase tracking-[0.1em] text-body">
                        <ol className="flex gap-2">
                            {crumbs.map((c, i) => (
                                <li key={c.path} className="flex gap-2">
                                    {i > 0 && <span aria-hidden="true">/</span>}
                                    {i < crumbs.length - 1 ? (
                                        <Link href={c.path} className="editorial-nav-link">{c.name}</Link>
                                    ) : (
                                        <span aria-current="page" className="text-heading">{c.name}</span>
                                    )}
                                </li>
                            ))}
                        </ol>
                    </nav>
                    {children}
                </div>
                <Contact />
            </main>
            <Footer />
        </div>
    );
}