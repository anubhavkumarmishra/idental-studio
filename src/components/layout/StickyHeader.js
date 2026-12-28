import { useEffect, useState } from "react";
import { Menu, X, CalendarCheck } from "lucide-react";
import Logo from "../Logo";
import { scrollToId } from "../../lib/scroll";

const LINKS = [
    { label: "Treatments", id: "treatments", testid: "nav-link-treatments" },
    { label: "About Dr. Mahima", id: "about", testid: "nav-link-about" },
    { label: "Patient Stories", id: "stories", testid: "nav-link-reviews" },
    { label: "FAQ", id: "faq", testid: "nav-link-faq" },
    { label: "Location", id: "location", testid: "nav-link-location" },
];

export default function StickyHeader() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const go = (id) => {
        setOpen(false);
        scrollToId(id);
    };

    return (
        <header
            data-testid="dental-studio-header"
            className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
                scrolled || open
                    ? "bg-[#FAF8F5]/85 backdrop-blur-xl border-b border-pine/10 shadow-[0_4px_24px_rgba(13,92,82,0.06)]"
                    : "bg-transparent border-b border-transparent"
            }`}
        >
            <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5">
                <a
                    data-testid="dental-studio-logo-link"
                    href="#top"
                    onClick={(e) => {
                        e.preventDefault();
                        window.__lenis
                            ? window.__lenis.scrollTo(0, { duration: 1.4 })
                            : window.scrollTo({ top: 0, behavior: "smooth" });
                        setOpen(false);
                    }}
                    className="shrink-0"
                >
                    <Logo />
                </a>

                <nav className="hidden items-center gap-8 lg:flex">
                    {LINKS.map((l) => (
                        <button
                            key={l.id}
                            data-testid={l.testid}
                            onClick={() => go(l.id)}
                            className="group relative text-[13px] font-semibold text-slate-700 transition-colors hover:text-pine"
                        >
                            {l.label}
                            <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-champagne transition-all duration-300 group-hover:w-full" />
                        </button>
                    ))}
                </nav>

                <div className="flex items-center gap-3">
                    <button
                        data-testid="header-cta-book-appointment"
                        onClick={() => go("booking")}
                        className="hidden sm:inline-flex items-center gap-2 rounded-full bg-pine-deep px-5 py-2.5 text-[13px] font-semibold text-[#FAF8F5] transition-all duration-300 hover:bg-pine hover:shadow-[0_10px_30px_-10px_rgba(13,92,82,0.5)]"
                    >
                        <CalendarCheck className="h-4 w-4 text-champagne" />
                        Book Appointment
                    </button>
                    <button
                        data-testid="header-mobile-menu-toggle"
                        onClick={() => setOpen((v) => !v)}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-pine/15 text-pine lg:hidden"
                        aria-label="Toggle menu"
                    >
                        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>
            </div>

            <div
                className={`overflow-hidden transition-all duration-500 lg:hidden ${
                    open ? "max-h-[420px] border-t border-pine/10" : "max-h-0"
                }`}
            >
                <div className="space-y-1 bg-[#FAF8F5]/95 px-5 py-4 backdrop-blur-xl">
                    {LINKS.map((l) => (
                        <button
                            key={l.id}
                            data-testid={`mobile-${l.testid}`}
                            onClick={() => go(l.id)}
                            className="block w-full rounded-xl px-4 py-3 text-left text-sm font-semibold text-slate-700 transition-colors hover:bg-pine-light hover:text-pine"
                        >
                            {l.label}
                        </button>
                    ))}
                    <button
                        data-testid="mobile-header-cta-book-appointment"
                        onClick={() => go("booking")}
                        className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-pine-deep px-4 py-3.5 text-sm font-semibold text-[#FAF8F5]"
                    >
                        <CalendarCheck className="h-4 w-4 text-champagne" />
                        Book Appointment
                    </button>
                </div>
            </div>
        </header>
    );
}
