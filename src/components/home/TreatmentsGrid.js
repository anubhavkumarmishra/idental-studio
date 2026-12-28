import {
    Sparkles,
    Anchor,
    ShieldPlus,
    Droplets,
    Zap,
    Video,
    ArrowUpRight,
} from "lucide-react";
import { Eyebrow, FadeUp } from "../Motion";
import { TREATMENTS } from "../../data/site";

const ICONS = {
    Sparkles,
    Anchor,
    ShieldPlus,
    Droplets,
    Zap,
    Video,
};

export default function TreatmentsGrid({ onBook }) {
    return (
        <section
            id="treatments"
            data-testid="treatments-section"
            className="bg-ivory-deep py-24 lg:py-32"
        >
            <div className="mx-auto max-w-7xl px-5">
                <FadeUp className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                    <div>
                        <Eyebrow>Treatments &amp; Services</Eyebrow>
                        <h2 className="mt-5 max-w-xl font-serif text-3xl font-light leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-[2.9rem]">
                            Complete care, under one{" "}
                            <span className="italic text-pine">calm</span> roof.
                        </h2>
                    </div>
                    <p className="max-w-sm text-sm leading-relaxed text-slate-600">
                        Every treatment begins with a clear explanation and an
                        upfront estimate — you approve before we begin.
                    </p>
                </FadeUp>

                <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {TREATMENTS.map((t, i) => {
                        const Icon = ICONS[t.icon];
                        return (
                            <FadeUp key={t.id} delay={(i % 3) * 0.1} className="h-full">
                                <article
                                    data-testid={`treatment-card-${t.id}`}
                                    className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#E6E2D8] bg-white p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-pine/30 hover:shadow-[0_28px_60px_-28px_rgba(13,92,82,0.3)]"
                                >
                                    <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-pine to-champagne transition-transform duration-500 group-hover:scale-x-100" />
                                    <div className="flex items-start justify-between">
                                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-pine-light text-pine transition-colors duration-500 group-hover:bg-pine group-hover:text-[#FAF8F5]">
                                            <Icon className="h-5 w-5" />
                                        </span>
                                        <ArrowUpRight className="h-5 w-5 text-champagne opacity-0 transition-all duration-500 group-hover:translate-x-0.5 group-hover:opacity-100" />
                                    </div>
                                    <h3 className="mt-6 font-serif text-[1.35rem] font-medium leading-snug tracking-tight text-slate-900">
                                        {t.title}
                                    </h3>
                                    <p className="mt-2.5 flex-1 text-[13.5px] leading-relaxed text-slate-600">
                                        {t.desc}
                                    </p>
                                    <button
                                        data-testid={`treatment-book-btn-${t.id}`}
                                        onClick={() => onBook(t.title)}
                                        className="group/btn mt-7 inline-flex items-center gap-2 self-start border-t border-[#E6E2D8] pt-5 text-[13px] font-bold text-pine transition-colors hover:text-champagne-dark"
                                    >
                                        <span className="relative">
                                            Book for this treatment
                                            <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-100 bg-pine/30 transition-transform duration-300 group-hover/btn:scale-x-0" />
                                            <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-champagne transition-transform duration-300 delay-100 group-hover/btn:scale-x-100" />
                                        </span>
                                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                                    </button>
                                </article>
                            </FadeUp>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
