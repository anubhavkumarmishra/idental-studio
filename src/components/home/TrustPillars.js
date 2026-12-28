import { FileCheck, HeartHandshake, Award } from "lucide-react";
import { Eyebrow, FadeUp } from "../Motion";

const PILLARS = [
    {
        n: "01",
        icon: FileCheck,
        title: "No-Surprise Transparency",
        body: "Every procedure, timeline, and cost is explained clearly before we begin — you approve the plan before we touch a single tool.",
    },
    {
        n: "02",
        icon: HeartHandshake,
        title: "Gentle, Anxiety-Free Care",
        body: "Known for a calm, hygienic environment and a gentle touch — for nervous kids, working professionals and everyone in between.",
    },
    {
        n: "03",
        icon: Award,
        title: "9+ Years of Clinical Excellence",
        body: "Registered dental surgeon (Reg. A-5883) specializing in implants and smile transformations, trusted since 2017.",
    },
];

export default function TrustPillars() {
    return (
        <section data-testid="trust-pillars-section" className="py-24 lg:py-28">
            <div className="mx-auto max-w-7xl px-5">
                <FadeUp>
                    <Eyebrow>Why Patients Trust iDental Studio</Eyebrow>
                    <h2 className="mt-5 max-w-2xl font-serif text-3xl font-light leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-[2.9rem]">
                        The standard behind every{" "}
                        <span className="italic text-pine">five-star</span> visit.
                    </h2>
                </FadeUp>

                <div className="mt-14 grid gap-5 md:grid-cols-3">
                    {PILLARS.map((p, i) => (
                        <FadeUp key={p.n} delay={i * 0.12} className="h-full">
                            <article
                                data-testid={`trust-pillar-card-${p.n}`}
                                className="group flex h-full flex-col rounded-3xl border border-[#E6E2D8] bg-white p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-pine/30 hover:shadow-[0_28px_60px_-28px_rgba(13,92,82,0.3)]"
                            >
                                <div className="flex items-start justify-between">
                                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-pine-light transition-colors duration-500 group-hover:bg-pine">
                                        <p.icon className="h-5.5 w-5.5 h-[22px] w-[22px] text-pine transition-colors duration-500 group-hover:text-[#FAF8F5]" />
                                    </span>
                                    <span className="font-mono text-sm font-medium text-champagne-dark">
                                        {p.n}
                                    </span>
                                </div>
                                <h3 className="mt-7 font-serif text-2xl font-medium tracking-tight text-slate-900">
                                    {p.title}
                                </h3>
                                <p className="mt-3 flex-1 text-[14px] leading-relaxed text-slate-600">
                                    {p.body}
                                </p>
                                <span className="mt-7 block h-px w-10 bg-champagne transition-all duration-500 group-hover:w-20" />
                            </article>
                        </FadeUp>
                    ))}
                </div>
            </div>
        </section>
    );
}
