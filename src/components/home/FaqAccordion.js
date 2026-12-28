import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Eyebrow, FadeUp, EASE } from "../Motion";
import { FAQS } from "../../data/site";

export default function FaqAccordion() {
    const [open, setOpen] = useState(0);

    return (
        <section
            id="faq"
            data-testid="faq-section"
            className="bg-ivory-deep py-24 lg:py-32"
        >
            <div className="mx-auto max-w-3xl px-5">
                <FadeUp className="text-center">
                    <Eyebrow>Good to Know</Eyebrow>
                    <h2 className="mt-5 font-serif text-3xl font-light leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-[2.9rem]">
                        Questions, answered{" "}
                        <span className="italic text-pine">honestly.</span>
                    </h2>
                </FadeUp>

                <div className="mt-12 space-y-3.5">
                    {FAQS.map((f, i) => {
                        const isOpen = open === i;
                        return (
                            <FadeUp key={f.q} delay={i * 0.07}>
                                <div
                                    data-testid={`faq-accordion-item-${i + 1}`}
                                    className={`overflow-hidden rounded-2xl border bg-white transition-colors duration-300 ${
                                        isOpen ? "border-pine/30" : "border-[#E6E2D8]"
                                    }`}
                                >
                                    <button
                                        data-testid={`faq-question-${i + 1}`}
                                        onClick={() => setOpen(isOpen ? -1 : i)}
                                        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                                    >
                                        <span className="font-serif text-lg font-medium leading-snug text-slate-900 sm:text-xl">
                                            {f.q}
                                        </span>
                                        <span
                                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                                                isOpen
                                                    ? "rotate-45 bg-pine text-[#FAF8F5]"
                                                    : "bg-pine-light text-pine"
                                            }`}
                                        >
                                            <Plus className="h-4 w-4" />
                                        </span>
                                    </button>
                                    <AnimatePresence initial={false}>
                                        {isOpen && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.45, ease: EASE }}
                                                className="overflow-hidden"
                                            >
                                                <p className="px-6 pb-6 text-[14px] leading-relaxed text-slate-600">
                                                    {f.a}
                                                </p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </FadeUp>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
