import { motion } from "framer-motion";

export const EASE = [0.16, 1, 0.3, 1];

export function MaskedLines({
    lines,
    className = "",
    lineClassName = "",
    delay = 0,
    stagger = 0.14,
}) {
    return (
        <span className={className}>
            {lines.map((line, i) => (
                <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                    <motion.span
                        className="block will-change-transform"
                        initial={{ y: "112%" }}
                        animate={{ y: "0%" }}
                        transition={{
                            duration: 1.1,
                            ease: EASE,
                            delay: delay + i * stagger,
                        }}
                    >
                        {line}
                    </motion.span>
                </span>
            ))}
        </span>
    );
}

export function FadeUp({
    children,
    className = "",
    delay = 0,
    y = 26,
    amount = 0.15,
}) {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount }}
            transition={{ duration: 0.8, ease: EASE, delay }}
        >
            {children}
        </motion.div>
    );
}

export function Eyebrow({ children, light = false }) {
    return (
        <span
            className={`inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] ${
                light ? "text-champagne" : "text-pine"
            }`}
        >
            <span className="h-1.5 w-1.5 rotate-45 bg-champagne" />
            {children}
        </span>
    );
}
