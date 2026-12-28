export const SITE = {
    name: "iDental Studio",
    fullName: "Dr. Mahima John Arul's iDental Studio",
    doctor: "Dr. Mahima John Arul",
    phone: "+91 77018 93629",
    phoneAlt: "+91 96255 61924",
    tel: "tel:+917701893629",
    telAlt: "tel:+919625561924",
    whatsapp: "https://wa.me/917701893629",
    whatsappText: encodeURIComponent(
        "Hi Dr. Mahima's iDental Studio! I'd like to book an appointment."
    ),
    consultUrl: "https://superprofile.bio/bookings/drmahimajohnarul",
    instagramUrl: "https://instagram.com/dr.mahimajohnarul",
    instagramHandle: "@dr.mahimajohnarul",
    address:
        "A-5, First Floor, Mehrauli - Badarpur (MB) Road, Khanpur, New Delhi, Delhi 110062",
    mapEmbed:
        "https://www.google.com/maps?q=A-5,+First+floor,+Mehrauli+-+Badarpur+Rd,+Khanpur,+New+Delhi+110062&output=embed",
    hours: "Monday – Saturday · 4:00 PM – 8:00 PM",
    fee: "₹500",
    rating: "5.0",
    reviews: "93",
};

export const IMAGES = {
    heroDentist:
        "https://static.prod-images.emergentagent.com/jobs/19ab9737-5656-439f-a5a5-6564f6ff1766/images/30f7b1027e50d391cb6d98eb2856001d4b383fca4b8f3cfebde6d1ee9818921f.jpeg",
    clinicLounge:
        "https://images.unsplash.com/photo-1771270731007-5998fa136d12?crop=entropy&cs=srgb&fm=jpg&q=85",
    consultExplain:
        "https://images.unsplash.com/photo-1777331903190-341a3dd0441b?crop=entropy&cs=srgb&fm=jpg&q=85",
    careMoment:
        "https://static.prod-images.emergentagent.com/jobs/19ab9737-5656-439f-a5a5-6564f6ff1766/images/b8a0770393370cf476dcc385bbcb35a6a6cc8db70ba87936faf7e4a1fe659ddd.jpeg",
    smileDetail:
        "https://static.prod-images.emergentagent.com/jobs/19ab9737-5656-439f-a5a5-6564f6ff1766/images/18e0321b6132dc9a4d9e9b19d89f5978b3e82fc3102192b36ca5263c4a7fbf04.jpeg",
};

export const TREATMENTS = [
    {
        id: "smile-makeovers",
        icon: "Sparkles",
        title: "Smile Makeovers & Aligners",
        desc: "Braces, clear aligners & malocclusion correction — planned digitally so you see the finish before we begin.",
    },
    {
        id: "dental-implants",
        icon: "Anchor",
        title: "Dental Implants",
        desc: "Permanent, natural-looking replacement for missing teeth — anchored, staged and explained clearly.",
    },
    {
        id: "root-canal",
        icon: "ShieldPlus",
        title: "Painless Root Canal (RCT)",
        desc: "Single-sitting & multi-visit tooth-saving care with gentle, step-by-step comfort at every stage.",
    },
    {
        id: "scaling-cleanup",
        icon: "Droplets",
        title: "Scaling & Preventive Cleanup",
        desc: "Gentle ultrasonic cleaning & gum care that leaves your mouth fresh — never sore.",
    },
    {
        id: "emergency-care",
        icon: "Zap",
        title: "Tooth Pain & Emergency Care",
        desc: "Same-day evaluation for acute toothaches — call us and we will make room for you.",
    },
    {
        id: "online-consult",
        icon: "Video",
        title: "Online Video Consultation",
        desc: "1:1 X-ray/photo review for remote & NRI patients, from anywhere in the world.",
    },
];

export const SLOTS = [
    "4:00 PM – 5:00 PM",
    "5:00 PM – 6:00 PM",
    "6:00 PM – 7:00 PM",
    "7:00 PM – 8:00 PM",
];

export const CONSULT_TYPES = ["In-Clinic at Khanpur", "Online Video Call"];

export const TESTIMONIALS = [
    {
        name: "Ananya Verma",
        locality: "Saket, New Delhi",
        treatment: "Painless Root Canal",
        quote:
            "Dr. Mahima put my X-ray on screen and explained every single step before she even began. For someone who has feared dentists all my life, it felt effortless — zero pain, zero surprises.",
    },
    {
        name: "Rahul Khanna",
        locality: "Sainik Farms, New Delhi",
        treatment: "Scaling & Cleanup",
        quote:
            "The gentlest dental cleanup I've ever had. The clinic is spotless — instruments opened fresh in front of me. Hygiene and honesty clearly run this practice. Evening slots fit my work hours perfectly.",
    },
    {
        name: "Meera Iyer",
        locality: "Khanpur, New Delhi",
        treatment: "Smile Makeover",
        quote:
            "My smile transformation has genuinely changed how I show up in photos and meetings. Natural, never 'done'. The plan and cost were explained upfront — absolutely nothing was pushed on me.",
    },
    {
        name: "Arjun Menon",
        locality: "London, UK (NRI Patient)",
        treatment: "Online Video Consult",
        quote:
            "I booked a 1:1 video consult before flying down to Delhi. Dr. Mahima reviewed my X-ray photos on the call and planned my entire treatment in advance. Landed, walked in, done. Flawless.",
    },
];

export const FAQS = [
    {
        q: "What is the consultation fee?",
        a: "Your consultation at iDental Studio is ₹500, which includes a thorough examination and a clear, step-by-step treatment plan with upfront costs. We accept UPI, NFC and card payments.",
    },
    {
        q: "Do you accept walk-in patients?",
        a: "Appointments are scheduled on a call/request basis so every patient gets dedicated, unhurried time. Please call or send a request before visiting — for acute toothaches, we do our best to arrange a same-day evaluation.",
    },
    {
        q: "How do I reach the clinic, and is parking available?",
        a: "We are on the First Floor of A-5, Mehrauli–Badarpur (MB) Road, Khanpur — easy to reach from Saket, Sainik Farms and Devli, with parking options along MB Road.",
    },
    {
        q: "How does an online video consultation work?",
        a: "Book a 1:1 slot through our online booking page, then share your dental X-rays or photos in advance. On the video call, Dr. Mahima reviews them with you, explains your options step-by-step, and plans your in-clinic visit if needed — ideal for NRI and outstation patients.",
    },
];
