export function Mark({ className = "h-10 w-10" }) {
    return (
        <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
            <circle cx="22" cy="22" r="22" fill="#0D5C52" />
            <path
                d="M22 12.6c-3.6-4.4-11.4-2.6-11.4 4.6 0 5.4 3.7 7.2 4.6 13.6.4 3.1 4.6 3.1 5.1 0 .7-3.8 1-5.8 1.7-5.8s1 2 1.7 5.8c.5 3.1 4.7 3.1 5.1 0 .9-6.4 4.6-8.2 4.6-13.6 0-7.2-7.8-9-11.4-4.6Z"
                fill="#FAF8F5"
            />
            <path
                d="M33.5 4.5l1.1 2.9 2.9 1.1-2.9 1.1-1.1 2.9-1.1-2.9-2.9-1.1 2.9-1.1z"
                fill="#D4AF37"
            />
        </svg>
    );
}

export default function Logo({ light = false }) {
    return (
        <span className="flex items-center gap-3">
            <Mark className="h-10 w-10 shrink-0" />
            <span className="leading-none">
                <span
                    className={`block font-serif text-[22px] leading-none tracking-tight ${
                        light ? "text-[#FAF8F5]" : "text-slate-900"
                    }`}
                >
                    iDental <span className="italic font-light">Studio</span>
                </span>
                <span
                    className={`mt-1.5 block font-mono text-[9px] uppercase tracking-[0.18em] ${
                        light ? "text-white/55" : "text-slate-500"
                    }`}
                >
                    by Dr. Mahima John Arul
                </span>
            </span>
        </span>
    );
}
