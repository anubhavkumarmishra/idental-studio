import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Star, Clock, ArrowRight, Video, IndianRupee } from "lucide-react";
import { MaskedLines, FadeUp } from "../Motion";
import { scrollToId } from "../../lib/scroll";
import { SITE, IMAGES } from "../../data/site";

const HEADLINE = [
    "Gentle, Transparent",
    "Dental Care —",
    "Explained Step-by-Step",
    "With Zero Surprises.",
];

export default function HeroSection() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });
    const y = useTransform(scrollYProgress, [0, 1], [0, 70]);

    return (
        <section
            id="top"
            data-testid="hero-section"
            ref={ref}
            className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28"
        >
            <div className="pointer-events-none absolute -right-44 -top-44 h-[560px] w-[560px] rounded-full bg-pine-light opacity-80 blur-3xl" />
            <div className="pointer-events-none absolute -left-52 top-1/3 h-[420px] w-[420px] rounded-full bg-champagne-subtle opacity-70 blur-3xl" />

            <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-7">
                    <FadeUp delay={0.05} y={16}>
                        <span
                            data-testid="hero-google-trust-badge"
                            className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-[22px] border border-champagne/40 bg-white/70 px-4 py-2 text-center text-[11px] font-semibold tracking-wide text-slate-700 backdrop-blur sm:text-xs"
                        >
                            <Star className="h-3.5 w-3.5 fill-champagne text-champagne" />
                            5.0 Rated on Google (93 Reviews)
                            <span className="text-slate-300">•</span>
                            <span>
                                Women-Owned Clinic in South Delhi
                            </span>
                        </span>
                    </FadeUp>

                    <h1 className="mt-7 font-serif text-4xl font-light leading-[1.06] tracking-tight text-slate-900 sm:text-6xl lg:text-[4.1rem]">
                        <MaskedLines
                            lines={HEADLINE}
                            delay={0.25}
                            lineClassName="[&:nth-child(4)]:[&>span]:italic [&:nth-child(4)]:[&>span]:text-pine [&:nth-child(4)]:[&>span]:font-normal"
                        />
                    </h1>

                    <FadeUp delay={0.75}>
                        <p className="mt-7 max-w-xl text-[15px] leading-relaxed text-slate-600 sm:text-lg">
                            Led by Dr. Mahima John Arul (BDS, 9+ Yrs Exp.) on MB Road,
                            Khanpur. Experience modern, pain-free dentistry tailored to
                            your smile.
                        </p>
                    </FadeUp>

                    <FadeUp delay={0.88}>
                        <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                            <button
                                data-testid="hero-cta-request-clinic-appointment"
                                onClick={() => scrollToId("booking")}
                                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-pine-deep px-7 py-4 text-sm font-semibold text-[#FAF8F5] transition-all duration-300 hover:bg-pine hover:shadow-[0_16px_40px_-12px_rgba(13,92,82,0.55)]"
                            >
                                Request Clinic Appointment
                                <ArrowRight className="h-4 w-4 text-champagne transition-transform duration-300 group-hover:translate-x-1" />
                            </button>
                            <a
                                data-testid="hero-cta-book-online-consult"
                                href={SITE.consultUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-pine/25 bg-white/60 px-7 py-4 text-sm font-semibold text-pine-deep backdrop-blur transition-all duration-300 hover:border-pine/50 hover:bg-white"
                            >
                                <Video className="h-4 w-4 text-champagne-dark transition-transform duration-300 group-hover:scale-110" />
                                Book 1:1 Online Video Consult
                            </a>
                        </div>
                    </FadeUp>

                    <FadeUp delay={1}>
                        <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500 sm:text-[11px]">
                            BDS · Delhi Dental Council Reg. A-5883
                            <span className="mx-2.5 text-champagne">·</span>
                            In practice since 2017
                        </p>
                    </FadeUp>
                </div>

                <div className="relative lg:col-span-5">
                    <motion.div style={{ y }} className="relative pb-14 lg:pb-0">
                        <div className="absolute -inset-3 rounded-b-[2.5rem] rounded-t-[999px] border border-champagne/45" />
                        <div className="relative aspect-[4/5] overflow-hidden rounded-b-[2rem] rounded-t-[999px] shadow-[0_40px_80px_-30px_rgba(8,59,52,0.45)]">
                            <img
                                src={IMAGES.heroDentist}
                                alt="Dr. Mahima John Arul at iDental Studio, Khanpur"
                                className="h-full w-full object-cover"
                                loading="eager"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-pine-deep/25 via-transparent to-transparent" />
                        </div>

                        <motion.div
                            data-testid="hero-google-rating-float"
                            animate={{ y: [0, -9, 0] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -right-3 top-10 hidden items-center gap-3 rounded-2xl border border-pine/10 bg-white/90 px-4 py-3 shadow-xl backdrop-blur md:flex lg:-right-8"
                        >
                            <span className="font-serif text-3xl font-medium text-pine-deep">
                                5.0
                            </span>
                            <span>
                                <span className="flex gap-0.5">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="h-3 w-3 fill-champagne text-champagne" />
                                    ))}
                                </span>
                                <span className="mt-1 block text-[10px] font-semibold text-slate-500">
                                    93 Verified Reviews
                                </span>
                            </span>
                        </motion.div>

                        <motion.div
                            data-testid="hero-evening-timings-card"
                            animate={{ y: [0, -7, 0] }}
                            transition={{
                                duration: 7,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: 0.8,
                            }}
                            className="relative z-10 mx-2 mt-6 flex items-center gap-4 rounded-2xl border border-pine/10 bg-white/95 px-5 py-4 shadow-[0_20px_50px_-20px_rgba(8,59,52,0.35)] backdrop-blur lg:absolute lg:-bottom-12 lg:-left-14 lg:mx-0 lg:mt-0"
                        >
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-pine-light">
                                <Clock className="h-5 w-5 text-pine" />
                            </span>
                            <span>
                                <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500">
                                    Evening Hours · Mon – Sat
                                </span>
                                <span className="mt-0.5 block font-serif text-lg font-semibold leading-tight text-slate-900">
                                    4:00 PM – 8:00 PM
                                </span>
                                <span className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-champagne-dark">
                                    <IndianRupee className="h-3 w-3" />
                                    Consultation: ₹500 · UPI / NFC / Card
                                </span>
                            </span>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
