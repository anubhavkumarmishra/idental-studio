import { ShieldCheck, CheckCircle2, Instagram } from "lucide-react";
import { Eyebrow, FadeUp } from "../Motion";
import { SITE, IMAGES } from "../../data/site";

const CREDENTIALS = [
    "BDS — Institute of Dental Education & Advanced Studies",
    "9+ years in practice, since 2017",
    "Delhi Dental Council Reg. No. A-5883",
    "Implants & smile transformations",
];

export default function DoctorAboutSection() {
    return (
        <section
            id="about"
            data-testid="doctor-about-section"
            className="overflow-hidden py-24 lg:py-32"
        >
            <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2 lg:gap-20">
                <FadeUp className="relative order-2 lg:order-1">
                    <div className="absolute -left-6 -top-6 h-40 w-40 rounded-full bg-champagne-subtle blur-2xl" />
                    <div className="relative">
                        <div className="overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-40px_rgba(8,59,52,0.5)]">
                            <img
                                src={IMAGES.consultExplain}
                                alt="Dr. Mahima explaining a treatment plan to a patient before beginning"
                                className="h-[420px] w-full object-cover sm:h-[520px]"
                                loading="lazy"
                            />
                        </div>
                        <div className="absolute -bottom-10 -right-4 hidden w-52 overflow-hidden rounded-2xl border-[5px] border-[#FAF8F5] shadow-2xl sm:block lg:-right-10">
                            <img
                                src={IMAGES.careMoment}
                                alt="Sterilised instruments prepared on a tray at iDental Studio"
                                className="h-36 w-full object-cover"
                                loading="lazy"
                            />
                        </div>
                        <span
                            data-testid="doctor-delhi-council-registration-badge"
                            className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-champagne/40 bg-white/90 px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-pine-deep shadow-lg backdrop-blur"
                        >
                            <ShieldCheck className="h-3.5 w-3.5 text-champagne-dark" />
                            Reg. No. A-5883 · Delhi Dental Council
                        </span>
                    </div>
                </FadeUp>

                <div className="order-1 lg:order-2">
                    <FadeUp>
                        <Eyebrow>Meet Your Dentist</Eyebrow>
                        <h2 className="mt-5 font-serif text-4xl font-light tracking-tight text-slate-900 sm:text-5xl">
                            Dr. Mahima <span className="italic text-pine">John Arul</span>
                        </h2>
                        <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">
                            BDS · Founder — iDental Studio, Khanpur
                        </p>
                    </FadeUp>

                    <FadeUp delay={0.12}>
                        <div className="mt-7 space-y-5 text-[15px] leading-relaxed text-slate-600">
                            <p>
                                A BDS graduate of the{" "}
                                <strong className="font-semibold text-slate-800">
                                    Institute of Dental Education &amp; Advanced Studies
                                </strong>
                                , Dr. Mahima has been in clinical practice since 2017 —
                                over nine years of implants, aligners, root canals and
                                smile transformations across South Delhi.
                            </p>
                            <p>
                                She founded iDental Studio as a calm, women-owned space
                                built on a simple promise:{" "}
                                <strong className="font-semibold text-slate-800">
                                    every step is explained before treatment begins
                                </strong>
                                . No jargon, no pressure, no hidden costs — just honest
                                dentistry that nervous first-timers and busy families
                                alike can relax into.
                            </p>
                            <p>
                                Between appointments, she busts everyday dental myths
                                for her Instagram community — so patients can make
                                decisions with facts, not fear.
                            </p>
                        </div>
                    </FadeUp>

                    <FadeUp delay={0.2}>
                        <ul className="mt-9 grid gap-3 sm:grid-cols-2">
                            {CREDENTIALS.map((c) => (
                                <li
                                    key={c}
                                    className="flex items-start gap-2.5 text-[13px] font-medium leading-snug text-slate-700"
                                >
                                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-pine" />
                                    {c}
                                </li>
                            ))}
                        </ul>
                    </FadeUp>

                    <FadeUp delay={0.28}>
                        <a
                            data-testid="doctor-instagram-profile-link"
                            href={SITE.instagramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group mt-9 inline-flex items-center gap-2.5 rounded-full border border-pine/25 bg-white/60 px-6 py-3 text-sm font-semibold text-pine-deep transition-all duration-300 hover:border-pine/50 hover:bg-white"
                        >
                            <Instagram className="h-4 w-4 text-champagne-dark transition-transform duration-300 group-hover:scale-110" />
                            Follow {SITE.instagramHandle}
                        </a>
                    </FadeUp>
                </div>
            </div>
        </section>
    );
}
