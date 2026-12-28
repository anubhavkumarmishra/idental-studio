import { MapPin, Clock, IndianRupee, Phone, Instagram } from "lucide-react";
import WhatsAppIcon from "../WhatsAppIcon";
import Logo from "../Logo";
import { scrollToId } from "../../lib/scroll";
import { SITE } from "../../data/site";

const QUICK_LINKS = [
    { label: "Treatments", id: "treatments" },
    { label: "About Dr. Mahima", id: "about" },
    { label: "Patient Stories", id: "stories" },
    { label: "FAQ", id: "faq" },
    { label: "Book Appointment", id: "booking" },
];

export default function LocationFooter() {
    return (
        <footer
            id="location"
            data-testid="location-footer-section"
            className="relative overflow-hidden bg-[#083B34] text-[#FAF8F5]"
        >
            <div className="pointer-events-none absolute -left-40 -top-40 h-[420px] w-[420px] rounded-full bg-pine opacity-50 blur-3xl" />

            <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-20">
                <div className="grid gap-12 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                        <Logo light />
                        <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">
                            Anxiety-free, transparent dentistry on MB Road, Khanpur —
                            where every step is explained before treatment begins.
                        </p>
                        <iframe
                            data-testid="footer-google-map-iframe"
                            title="iDental Studio on Google Maps — A-5, First Floor, MB Road, Khanpur, New Delhi 110062"
                            src={SITE.mapEmbed}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="mt-8 h-64 w-full rounded-2xl border border-champagne/25 grayscale-[0.2]"
                            allowFullScreen
                        />
                    </div>

                    <div className="lg:col-span-4">
                        <h4 className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-champagne">
                            Visit the Studio
                        </h4>
                        <ul className="mt-6 space-y-5 text-sm">
                            <li className="flex items-start gap-3.5">
                                <MapPin className="mt-0.5 h-[18px] w-[18px] shrink-0 text-champagne" />
                                <a
                                    href={SITE.mapEmbed.replace("&output=embed", "")}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="leading-relaxed text-white/80 underline-offset-4 hover:text-champagne hover:underline"
                                >
                                    {SITE.address}
                                </a>
                            </li>
                            <li className="flex items-start gap-3.5">
                                <Clock className="mt-0.5 h-[18px] w-[18px] shrink-0 text-champagne" />
                                <span className="text-white/80">
                                    {SITE.hours}
                                    <span className="block text-xs text-white/45">
                                        Appointments on call / request basis
                                    </span>
                                </span>
                            </li>
                            <li className="flex items-start gap-3.5">
                                <IndianRupee className="mt-0.5 h-[18px] w-[18px] shrink-0 text-champagne" />
                                <span className="text-white/80">
                                    Consultation {SITE.fee}
                                    <span className="block text-xs text-white/45">
                                        UPI · NFC · Card accepted
                                    </span>
                                </span>
                            </li>
                            <li className="flex items-start gap-3.5">
                                <Phone className="mt-0.5 h-[18px] w-[18px] shrink-0 text-champagne" />
                                <span>
                                    <a
                                        data-testid="footer-phone-call-link"
                                        href={SITE.tel}
                                        className="block font-semibold text-white/90 underline-offset-4 hover:text-champagne hover:underline"
                                    >
                                        {SITE.phone}
                                    </a>
                                    <a
                                        data-testid="footer-phone-alt-link"
                                        href={SITE.telAlt}
                                        className="mt-1 block text-white/70 underline-offset-4 hover:text-champagne hover:underline"
                                    >
                                        {SITE.phoneAlt}
                                    </a>
                                    <a
                                        data-testid="footer-whatsapp-chat-link"
                                        href={`${SITE.whatsapp}?text=${SITE.whatsappText}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-2.5 inline-flex items-center gap-2 rounded-full bg-champagne px-4 py-2 text-[12px] font-bold text-[#083B34] transition-transform hover:scale-[1.03]"
                                    >
                                        <WhatsAppIcon className="h-3.5 w-3.5" />
                                        WhatsApp the Studio
                                    </a>
                                </span>
                            </li>
                        </ul>
                    </div>

                    <div className="lg:col-span-3">
                        <h4 className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-champagne">
                            Quick Links
                        </h4>
                        <ul className="mt-6 space-y-3 text-sm">
                            {QUICK_LINKS.map((l) => (
                                <li key={l.id}>
                                    <button
                                        data-testid={`footer-quick-link-${l.id}`}
                                        onClick={() => scrollToId(l.id)}
                                        className="text-white/75 underline-offset-4 transition-colors hover:text-champagne hover:underline"
                                    >
                                        {l.label}
                                    </button>
                                </li>
                            ))}
                            <li>
                                <a
                                    data-testid="footer-online-consult-link"
                                    href={SITE.consultUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-white/75 underline-offset-4 transition-colors hover:text-champagne hover:underline"
                                >
                                    Online Consultation
                                </a>
                            </li>
                            <li>
                                <a
                                    data-testid="footer-instagram-link"
                                    href={SITE.instagramUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-white/75 underline-offset-4 transition-colors hover:text-champagne hover:underline"
                                >
                                    <Instagram className="h-4 w-4" />
                                    {SITE.instagramHandle}
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-7 text-[11px] text-white/40 sm:flex-row">
                    <span>
                        © {new Date().getFullYear()} {SITE.fullName} · Delhi Dental
                        Council Reg. No. A-5883
                    </span>
                    <span className="font-mono uppercase tracking-[0.16em]">
                        Khanpur · Saket · Sainik Farms · Devli · NRI Online
                    </span>
                </div>
            </div>
        </footer>
    );
}
