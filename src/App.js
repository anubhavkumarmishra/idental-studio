import { useCallback, useEffect, useState } from "react";
import Lenis from "lenis";
import { Toaster, toast } from "sonner";
import StickyHeader from "./components/layout/StickyHeader";
import MobileStickyBar from "./components/layout/MobileStickyBar";
import LocationFooter from "./components/layout/LocationFooter";
import HeroSection from "./components/home/HeroSection";
import EditorialMarquee from "./components/home/EditorialMarquee";
import TrustPillars from "./components/home/TrustPillars";
import TreatmentsGrid from "./components/home/TreatmentsGrid";
import DoctorAboutSection from "./components/home/DoctorAboutSection";
import TestimonialsSection from "./components/home/TestimonialsSection";
import AppointmentFormWhatsApp from "./components/home/AppointmentFormWhatsApp";
import FaqAccordion from "./components/home/FaqAccordion";
import { scrollToId } from "./lib/scroll";

export default function App() {
    const [treatment, setTreatment] = useState("");

    useEffect(() => {
        const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
        window.__lenis = lenis;
        let raf;
        const loop = (time) => {
            lenis.raf(time);
            raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
        return () => {
            cancelAnimationFrame(raf);
            lenis.destroy();
        };
    }, []);

    const handleBookTreatment = useCallback((name) => {
        setTreatment(name);
        scrollToId("booking");
        toast.success(`${name} pre-selected`, {
            description: "Finish the form and send your request on WhatsApp.",
        });
    }, []);

    return (
        <div className="min-h-screen bg-[#FAF8F5] font-sans text-slate-900 antialiased">
            <Toaster
                position="top-center"
                richColors
                toastOptions={{ style: { fontFamily: "'Plus Jakarta Sans', sans-serif" } }}
            />
            <StickyHeader />
            <main className="pb-20 md:pb-0">
                <HeroSection />
                <EditorialMarquee />
                <TrustPillars />
                <TreatmentsGrid onBook={handleBookTreatment} />
                <DoctorAboutSection />
                <TestimonialsSection />
                <AppointmentFormWhatsApp
                    treatment={treatment}
                    onTreatmentChange={setTreatment}
                />
                <FaqAccordion />
            </main>
            <LocationFooter />
            <MobileStickyBar />
        </div>
    );
}
