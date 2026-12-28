import Marquee from "react-fast-marquee";
import { Sparkle } from "lucide-react";

const ITEMS = [
    "Anxiety-Free Dentistry",
    "Zero Hidden Charges",
    "Delhi Dental Council Reg. A-5883",
    "Women-Owned Studio",
    "Single-Sitting RCT",
    "Khanpur · Saket · Sainik Farms · Devli",
    "93 Five-Star Reviews",
    "Evening Hours 4 – 8 PM",
];

export default function EditorialMarquee() {
    return (
        <section
            data-testid="editorial-marquee-strip"
            aria-label="Clinic highlights"
            className="overflow-hidden border-y border-champagne/25 bg-white/60 py-5"
        >
            <Marquee speed={32} gradient gradientColor="#FAF8F5" gradientWidth={110} pauseOnHover>
                {ITEMS.map((item) => (
                    <span key={item} className="mx-7 flex items-center gap-7">
                        <span className="whitespace-nowrap font-serif text-lg italic text-pine-deep">
                            {item}
                        </span>
                        <Sparkle className="h-3.5 w-3.5 fill-champagne text-champagne" />
                    </span>
                ))}
            </Marquee>
        </section>
    );
}
