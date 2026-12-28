import { Phone } from "lucide-react";
import WhatsAppIcon from "../WhatsAppIcon";
import { SITE } from "../../data/site";

export default function MobileStickyBar() {
    return (
        <div
            data-testid="mobile-fixed-bottom-bar"
            className="fixed inset-x-0 bottom-0 z-50 md:hidden"
        >
            <div
                className="mx-3 mb-3 grid grid-cols-2 gap-2 rounded-2xl border border-champagne/30 bg-[#083B34]/95 p-2 shadow-[0_-8px_40px_rgba(8,59,52,0.35)] backdrop-blur-xl"
                style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
            >
                <a
                    data-testid="mobile-bar-call-button"
                    href={SITE.tel}
                    className="flex items-center justify-center gap-2 rounded-xl border border-white/15 py-3 text-[13px] font-semibold text-[#FAF8F5] transition-colors active:bg-white/10"
                >
                    <Phone className="h-4 w-4 text-champagne" />
                    Call Now
                </a>
                <a
                    data-testid="mobile-bar-whatsapp-button"
                    href={`${SITE.whatsapp}?text=${SITE.whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl bg-champagne py-3 text-[13px] font-bold text-[#083B34] transition-transform active:scale-[0.98]"
                >
                    <WhatsAppIcon className="h-4 w-4" />
                    WhatsApp Us
                </a>
            </div>
        </div>
    );
}
