import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
    Clock,
    IndianRupee,
    Phone,
    Video,
    CalendarCheck,
    CheckCircle2,
    ArrowRight,
} from "lucide-react";
import WhatsAppIcon from "../WhatsAppIcon";
import { Eyebrow, FadeUp, EASE } from "../Motion";
import { SITE, IMAGES, TREATMENTS, SLOTS, CONSULT_TYPES } from "../../data/site";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const fmtDate = (iso) => {
    if (!iso) return "—";
    const [y, m, d] = iso.split("-").map(Number);
    return `${d} ${MONTHS[m - 1]} ${y}`;
};

const labelCls = "mb-1.5 block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500";
const inputCls =
    "w-full rounded-xl border border-[#E6E2D8] bg-[#FAF8F5]/70 px-4 py-3 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-pine/50 focus:bg-white focus:ring-4 focus:ring-pine/10";
const errCls = "mt-1.5 text-[11px] font-semibold text-red-500";

export default function AppointmentFormWhatsApp({ treatment, onTreatmentChange }) {
    const [form, setForm] = useState({
        name: "",
        phone: "",
        type: CONSULT_TYPES[0],
        date: "",
        slot: "",
        notes: "",
    });
    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);

    const set = (key) => (e) => {
        setForm((f) => ({ ...f, [key]: e.target.value }));
        setErrors((er) => ({ ...er, [key]: undefined }));
    };

    const validate = () => {
        const er = {};
        if (form.name.trim().length < 2) er.name = "Please enter the patient's full name.";
        const digits = form.phone.replace(/\D/g, "");
        if (digits.length < 10 || digits.length > 13)
            er.phone = "Enter a valid phone / WhatsApp number.";
        if (!treatment) er.treatment = "Select a treatment.";
        if (!form.date) er.date = "Pick a preferred date.";
        if (!form.slot) er.slot = "Choose a time slot.";
        return er;
    };

    const message = [
        "*New Appointment Request*",
        "iDental Studio — Khanpur, MB Road",
        "",
        `Name: ${form.name.trim() || "—"}`,
        `Phone: ${form.phone.trim() || "—"}`,
        `Treatment: ${treatment || "—"}`,
        `Consultation Type: ${form.type}`,
        `Preferred Date: ${fmtDate(form.date)}`,
        `Preferred Time: ${form.slot || "—"}`,
        form.notes.trim() ? `Notes: ${form.notes.trim()}` : null,
        "",
        "Sent from the iDental Studio website",
    ]
        .filter((l) => l !== null)
        .join("\n");

    const onSubmit = (e) => {
        e.preventDefault();
        const er = validate();
        setErrors(er);
        if (Object.keys(er).length) {
            setSubmitted(false);
            return;
        }
        setSubmitted(true);
    };

    const sendWhatsApp = () => {
        window.open(
            `https://wa.me/917701893629?text=${encodeURIComponent(message)}`,
            "_blank",
            "noopener,noreferrer"
        );
    };

    const today = new Date().toISOString().slice(0, 10);

    return (
        <section
            id="booking"
            data-testid="appointment-booking-section"
            className="py-24 lg:py-32"
        >
            <div className="mx-auto max-w-7xl px-5">
                <FadeUp className="mx-auto max-w-2xl text-center">
                    <Eyebrow>Book Your Visit</Eyebrow>
                    <h2 className="mt-5 font-serif text-3xl font-light leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-[2.9rem]">
                        Request an appointment in{" "}
                        <span className="italic text-pine">under a minute.</span>
                    </h2>
                    <p
                        data-testid="appointment-confirmation-note"
                        className="mx-auto mt-4 max-w-lg rounded-2xl border border-champagne/40 bg-champagne-subtle px-5 py-3 text-[13px] font-medium leading-relaxed text-slate-700"
                    >
                        Appointments are scheduled on a confirmation basis so every
                        patient gets dedicated, unhurried time.
                    </p>
                </FadeUp>

                <div className="mt-14 grid gap-6 lg:grid-cols-12">
                    <FadeUp className="lg:col-span-5">
                        <div className="relative h-full overflow-hidden rounded-[2rem] bg-pine-deep p-8 text-[#FAF8F5] sm:p-10">
                            <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-pine blur-3xl opacity-70" />
                            <div className="relative">
                                <div className="overflow-hidden rounded-2xl">
                                    <img
                                        src={IMAGES.clinicLounge}
                                        alt="The calm interior of iDental Studio in Khanpur"
                                        className="h-44 w-full object-cover"
                                        loading="lazy"
                                    />
                                </div>
                                <h3 className="mt-8 font-serif text-3xl font-light">
                    Visit the studio — <span className="italic text-champagne">or meet online.</span>
                                </h3>
                                <ul className="mt-8 space-y-5 text-sm">
                                    <li className="flex items-start gap-3.5">
                                        <Clock className="mt-0.5 h-4.5 w-4.5 h-[18px] w-[18px] shrink-0 text-champagne" />
                                        <span>
                                            <strong className="block text-[13px] font-bold">Clinic Hours</strong>
                                            <span className="text-white/65">{SITE.hours}</span>
                                            <span className="block text-xs text-white/45">
                                                Appointments on call / request basis
                                            </span>
                                        </span>
                                    </li>
                                    <li className="flex items-start gap-3.5">
                                        <IndianRupee className="mt-0.5 h-[18px] w-[18px] shrink-0 text-champagne" />
                                        <span>
                                            <strong className="block text-[13px] font-bold">Consultation — ₹500</strong>
                                            <span className="text-white/65">UPI · NFC · Card accepted</span>
                                        </span>
                                    </li>
                                    <li className="flex items-start gap-3.5">
                                        <Phone className="mt-0.5 h-[18px] w-[18px] shrink-0 text-champagne" />
                                        <span>
                                            <strong className="block text-[13px] font-bold">Talk to us</strong>
                                            <a href={SITE.tel} className="block text-white/75 underline-offset-4 hover:text-champagne hover:underline">
                                                {SITE.phone}
                                            </a>
                                            <a href={SITE.telAlt} className="block text-white/75 underline-offset-4 hover:text-champagne hover:underline">
                                                {SITE.phoneAlt}
                                            </a>
                                        </span>
                                    </li>
                                    <li className="flex items-start gap-3.5">
                                        <Video className="mt-0.5 h-[18px] w-[18px] shrink-0 text-champagne" />
                                        <span>
                                            <strong className="block text-[13px] font-bold">Prefer video?</strong>
                                            <a
                                                href={SITE.consultUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-white/75 underline underline-offset-4 hover:text-champagne"
                                            >
                                                Book a 1:1 online consult
                                            </a>
                                        </span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </FadeUp>

                    <FadeUp delay={0.1} className="lg:col-span-7">
                        <form
                            onSubmit={onSubmit}
                            noValidate
                            className="rounded-[2rem] border border-[#E6E2D8] bg-white p-6 shadow-[0_30px_70px_-40px_rgba(8,59,52,0.25)] sm:p-9"
                        >
                            <div className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <label htmlFor="pt-name" className={labelCls}>
                                        Patient Full Name *
                                    </label>
                                    <input
                                        id="pt-name"
                                        data-testid="appointment-input-name"
                                        className={inputCls}
                                        placeholder="e.g. Priya Sharma"
                                        value={form.name}
                                        onChange={set("name")}
                                    />
                                    {errors.name && (
                                        <p data-testid="appointment-error-name" className={errCls}>{errors.name}</p>
                                    )}
                                </div>
                                <div>
                                    <label htmlFor="pt-phone" className={labelCls}>
                                        Phone / WhatsApp Number *
                                    </label>
                                    <input
                                        id="pt-phone"
                                        data-testid="appointment-input-phone"
                                        type="tel"
                                        className={inputCls}
                                        placeholder="+91 ·····"
                                        value={form.phone}
                                        onChange={set("phone")}
                                    />
                                    {errors.phone && (
                                        <p data-testid="appointment-error-phone" className={errCls}>{errors.phone}</p>
                                    )}
                                </div>
                                <div className="sm:col-span-2">
                                    <label htmlFor="pt-treatment" className={labelCls}>
                                        Select Treatment *
                                    </label>
                                    <select
                                        id="pt-treatment"
                                        data-testid="appointment-select-treatment"
                                        className={`${inputCls} ${treatment ? "" : "text-slate-400"}`}
                                        value={treatment}
                                        onChange={(e) => {
                                            onTreatmentChange(e.target.value);
                                            setErrors((er) => ({ ...er, treatment: undefined }));
                                        }}
                                    >
                                        <option value="" disabled>
                                            Choose a treatment…
                                        </option>
                                        {TREATMENTS.map((t) => (
                                            <option key={t.id} value={t.title}>
                                                {t.title}
                                            </option>
                                        ))}
                                        <option value="General Consultation">
                                            Not sure yet — General Consultation
                                        </option>
                                    </select>
                                    {errors.treatment && (
                                        <p data-testid="appointment-error-treatment" className={errCls}>{errors.treatment}</p>
                                    )}
                                </div>

                                <div className="sm:col-span-2">
                                    <span className={labelCls}>Preferred Consultation Type *</span>
                                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                        {CONSULT_TYPES.map((t, i) => (
                                            <button
                                                key={t}
                                                type="button"
                                                data-testid={i === 0 ? "appointment-type-inclinic" : "appointment-type-online"}
                                                onClick={() => setForm((f) => ({ ...f, type: t }))}
                                                className={`flex items-center gap-2.5 rounded-xl border px-4 py-3.5 text-left text-[13px] font-semibold transition-all duration-300 ${
                                                    form.type === t
                                                        ? "border-pine bg-pine-light text-pine-deep"
                                                        : "border-[#E6E2D8] bg-[#FAF8F5]/70 text-slate-600 hover:border-pine/30"
                                                }`}
                                            >
                                                <span
                                                    className={`flex h-4 w-4 items-center justify-center rounded-full border-2 ${
                                                        form.type === t ? "border-pine" : "border-slate-300"
                                                    }`}
                                                >
                                                    {form.type === t && (
                                                        <span className="h-2 w-2 rounded-full bg-pine" />
                                                    )}
                                                </span>
                                                {t}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="pt-date" className={labelCls}>
                                        Preferred Date *
                                    </label>
                                    <input
                                        id="pt-date"
                                        data-testid="appointment-input-date"
                                        type="date"
                                        min={today}
                                        className={inputCls}
                                        value={form.date}
                                        onChange={set("date")}
                                    />
                                    {errors.date && (
                                        <p data-testid="appointment-error-date" className={errCls}>{errors.date}</p>
                                    )}
                                </div>
                                <div>
                                    <span className={labelCls}>Preferred Time Slot *</span>
                                    <div
                                        data-testid="appointment-select-slot"
                                        className="grid grid-cols-2 gap-2"
                                    >
                                        {SLOTS.map((s, i) => (
                                            <button
                                                key={s}
                                                type="button"
                                                data-testid={`appointment-slot-btn-${i + 1}`}
                                                onClick={() => {
                                                    setForm((f) => ({ ...f, slot: s }));
                                                    setErrors((er) => ({ ...er, slot: undefined }));
                                                }}
                                                className={`rounded-xl border px-2 py-2.5 text-[11.5px] font-semibold transition-all duration-300 ${
                                                    form.slot === s
                                                        ? "border-pine bg-pine text-[#FAF8F5]"
                                                        : "border-[#E6E2D8] bg-[#FAF8F5]/70 text-slate-600 hover:border-pine/30"
                                                }`}
                                            >
                                                {s}
                                            </button>
                                        ))}
                                    </div>
                                    {errors.slot && (
                                        <p data-testid="appointment-error-slot" className={errCls}>{errors.slot}</p>
                                    )}
                                </div>

                                <div className="sm:col-span-2">
                                    <label htmlFor="pt-notes" className={labelCls}>
                                        Notes <span className="font-medium normal-case tracking-normal text-slate-400">(optional)</span>
                                    </label>
                                    <textarea
                                        id="pt-notes"
                                        data-testid="appointment-input-notes"
                                        rows={3}
                                        className={`${inputCls} resize-none`}
                                        placeholder="Anything we should know — pain, anxiety, previous treatment, X-rays…"
                                        value={form.notes}
                                        onChange={set("notes")}
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                data-testid="appointment-form-submit-button"
                                className="group mt-7 flex w-full items-center justify-center gap-2.5 rounded-2xl bg-pine-deep py-4 text-sm font-bold tracking-wide text-[#FAF8F5] transition-all duration-300 hover:bg-pine hover:shadow-[0_16px_40px_-12px_rgba(13,92,82,0.55)]"
                            >
                                <CalendarCheck className="h-4 w-4 text-champagne" />
                                Request Appointment
                                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                            </button>
                            <p className="mt-3 text-center text-[11px] leading-relaxed text-slate-400">
                                No payment now — we confirm your slot on WhatsApp before anything is booked.
                            </p>

                            <AnimatePresence>
                                {submitted && (
                                    <motion.div
                                        data-testid="appointment-confirmation-summary"
                                        initial={{ opacity: 0, y: 24, height: 0 }}
                                        animate={{ opacity: 1, y: 0, height: "auto" }}
                                        exit={{ opacity: 0, y: 12, height: 0 }}
                                        transition={{ duration: 0.6, ease: EASE }}
                                        className="overflow-hidden"
                                    >
                                        <div className="mt-7 rounded-2xl border border-pine/20 bg-pine-light/60 p-6">
                                            <div className="flex items-center gap-3">
                                                <CheckCircle2 className="h-6 w-6 shrink-0 text-pine" />
                                                <p className="font-serif text-xl font-medium text-pine-deep">
                                                    Request ready, {form.name.trim().split(" ")[0]}!
                                                </p>
                                            </div>
                                            <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 text-[12.5px] sm:grid-cols-3">
                                                {[
                                                    ["Patient", form.name.trim()],
                                                    ["Phone", form.phone.trim()],
                                                    ["Treatment", treatment],
                                                    ["Type", form.type],
                                                    ["Date", fmtDate(form.date)],
                                                    ["Slot", form.slot],
                                                ].map(([k, v]) => (
                                                    <div key={k}>
                                                        <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-slate-500">
                                                            {k}
                                                        </dt>
                                                        <dd className="mt-0.5 font-semibold leading-snug text-slate-800">
                                                            {v}
                                                        </dd>
                                                    </div>
                                                ))}
                                            </dl>
                                            {form.notes.trim() && (
                                                <p className="mt-3 text-[12px] text-slate-600">
                                                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-slate-500">
                                                        Notes ·{" "}
                                                    </span>
                                                    {form.notes.trim()}
                                                </p>
                                            )}
                                            <div
                                                data-testid="appointment-live-whatsapp-preview"
                                                className="mt-5 whitespace-pre-wrap rounded-xl bg-pine-deep p-4 font-mono text-[10.5px] leading-relaxed text-[#FAF8F5]/85"
                                            >
                                                {message}
                                            </div>
                                            <a
                                                href={"https://api." + "whatsapp.com" + "/send?phone=917701893629&text=" + encodeURIComponent(message)}
                                                data-testid="appointment-submit-whatsapp-button"
                                                target="_blank" rel="noopener noreferrer"
                                                className="mt-4 flex w-full items-center justify-center gap-2.5 rounded-2xl bg-[#1FA855] py-4 text-sm font-bold tracking-wide text-white transition-all duration-300 hover:brightness-110 hover:shadow-[0_16px_40px_-12px_rgba(31,168,85,0.6)]"
                                            >
                                                <WhatsAppIcon className="h-4.5 w-4.5 h-[18px] w-[18px]" />
                                                Send Request via WhatsApp
                                            </a>
                                            <p className="mt-2.5 text-center text-[11px] text-slate-500">
                                                Opens WhatsApp with this exact message, addressed to {SITE.phone}.
                                            </p>
                                            <button
                                                type="button"
                                                data-testid="appointment-edit-details-button"
                                                onClick={() => setSubmitted(false)}
                                                className="mx-auto mt-3 block text-[12px] font-semibold text-pine underline underline-offset-4 hover:text-champagne-dark"
                                            >
                                                Edit details
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </form>
                    </FadeUp>
                </div>
            </div>
        </section>
    );
}
