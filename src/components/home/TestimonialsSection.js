import { Star } from "lucide-react";
import { Eyebrow, FadeUp } from "../Motion";
import { TESTIMONIALS, IMAGES } from "../../data/site";

function Stars() {
    return (
        <span className="flex gap-1">
            {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-champagne text-champagne" />
            ))}
        </span>
    );
}

export default function TestimonialsSection() {
    return (
        <section
            id="stories"
            data-testid="testimonials-section"
            className="relative overflow-hidden bg-[#083B34] py-24 text-[#FAF8F5] lg:py-32"
        >
            <div className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-pine opacity-60 blur-3xl" />
            <div className="pointer-events-none absolute -left-40 bottom-0 h-[380px] w-[380px] rounded-full bg-champagne opacity-[0.07] blur-3xl" />

            <div className="relative mx-auto max-w-7xl px-5">
                <FadeUp className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <Eyebrow light>Patient Stories</Eyebrow>
                        <h2 className="mt-5 max-w-xl font-serif text-3xl font-light leading-tight tracking-tight sm:text-4xl lg:text-[2.9rem]">
                            Loved by families across South Delhi —{" "}
                            <span className="italic text-champagne">and beyond.</span>
                        </h2>
                    </div>
                    <div
                        data-testid="google-rating-summary"
                        className="flex items-center gap-5"
                    >
                        <div className="h-24 w-[4.4rem] overflow-hidden rounded-t-full border border-champagne/40">
                            <img
                                src={IMAGES.smileDetail}
                                alt="A patient's natural, healthy smile after treatment"
                                className="h-full w-full object-cover"
                                loading="lazy"
                            />
                        </div>
                        <div>
                            <span className="font-serif text-6xl font-light leading-none text-champagne">
                                5.0
                            </span>
                            <Stars />
                            <p className="mt-1.5 text-xs font-medium text-white/60">
                                93 verified patient reviews on Google
                            </p>
                        </div>
                    </div>
                </FadeUp>

                <div className="mt-16 grid gap-5 md:grid-cols-2">
                    {TESTIMONIALS.map((t, i) => (
                        <FadeUp key={t.name} delay={(i % 2) * 0.12} className="h-full">
                            <figure
                                data-testid={`testimonial-card-${i + 1}`}
                                className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.05] p-8 backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:border-champagne/40 hover:bg-white/[0.08]"
                            >
                                <div className="flex items-center justify-between">
                                    <Stars />
                                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/40">
                                        Google Review
                                    </span>
                                </div>
                                <blockquote className="mt-6 flex-1 text-[15px] leading-relaxed text-white/85">
                                    “{t.quote}”
                                </blockquote>
                                <figcaption className="mt-7 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
                                    <div>
                                        <p className="text-sm font-bold">{t.name}</p>
                                        <p className="mt-0.5 text-xs text-white/50">
                                            {t.locality}
                                        </p>
                                    </div>
                                    <span className="shrink-0 rounded-full border border-champagne/35 px-3 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-champagne">
                                        {t.treatment}
                                    </span>
                                </figcaption>
                            </figure>
                        </FadeUp>
                    ))}
                </div>
            </div>
        </section>
    );
}
