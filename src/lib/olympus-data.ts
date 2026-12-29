export const GYM_INFO = {
  name: "Olympus Arena",
  fullName: "Olympus Arena Gym",
  tagline: "Rise Like a God",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://olympusarenagym.in",
  phoneRaw: "9981198106",
  phoneDisplay: "+91 99811 98106",
  whatsappBase: "https://wa.me/919981198106",
  address:
    "291 EB, behind Bombay Chemist, EB Sector, Scheme No 94 Sector EB, Indore, Madhya Pradesh 452010",
  shortAddress: "291 EB, Behind Bombay Chemist, Scheme No 94, Indore",
  postal: {
    streetAddress: "291 EB, behind Bombay Chemist, EB Sector, Scheme No 94 Sector EB",
    locality: "Indore",
    region: "Madhya Pradesh",
    postalCode: "452010",
    country: "IN",
  },
  geo: {
    latitude: 22.7538601,
    longitude: 75.9050111,
  },
  googleMapsUrl:
    "https://www.google.com/maps/place/OLYMPUS+ARENA+GYM/@22.7538601,75.9050111,17z/data=!3m1!4b1!4m6!3m5!1s0x39631dde140ffbad:0xfe9e54a0f0a62a0b!8m2!3d22.7538601!4d75.9050111!16s%2Fg%2F11z8wgpfy9?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
  instagramUrl: "https://www.instagram.com/olympusarenaindore/",
  facebookUrl:
    "https://www.facebook.com/p/Olympus-Arena-Indore-61597311418171/",
  timings: [
    { label: "Morning Session", hours: "5:30 AM – 11:30 AM" },
    { label: "Evening Session", hours: "4:00 PM – 10:30 PM" },
    { label: "Sunday Arena", hours: "7:00 AM – 12:00 PM" },
  ],
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${GYM_INFO.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export interface HeroSlide {
  id: string;
  label: string;
  eyebrow: string;
  statValue: string;
  statLabel: string;
  image: string;
  alt: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "strength",
    label: "Strength & Hypertrophy",
    eyebrow: "ARENA FLOOR 01",
    statValue: "5–60 KG",
    statLabel: "Competition Dumbbells",
    image: "/images/hero-overhead-press.jpg",
    alt: "Athlete performing seated overhead dumbbell press at Olympus Arena",
  },
  {
    id: "conditioning",
    label: "Athletic Conditioning",
    eyebrow: "ARENA FLOOR 02",
    statValue: "450+ Kcal",
    statLabel: "Metabolic Burn Zone",
    image: "/images/athlete-conditioning.jpg",
    alt: "Athlete training with matte black dumbbells and battle ropes",
  },
  {
    id: "iron-lab",
    label: "Olympic Squat Racks",
    eyebrow: "ARENA FLOOR 03",
    statValue: "Calibrated",
    statLabel: "Powerlifting Stations",
    image: "/images/arena-floor.jpg",
    alt: "Dark luxury gym floor with Olympic squat racks and crimson LED lighting",
  },
];

export const OFFERINGS = [
  {
    id: "plans",
    title: "Custom Workout Plans",
    description:
      "Muscle gain, fat loss, and fitness plans made for your daily routine and goals.",
    icon: "dumbbell" as const,
  },
  {
    id: "community",
    title: "Friendly Gym Atmosphere",
    description:
      "Work out alongside motivated members and helpful spotters in Scheme No 94.",
    icon: "users" as const,
  },
  {
    id: "coaching",
    title: "Certified Trainers",
    description:
      "Step-by-step exercise form guidance, workout tracking, and simple diet tips.",
    icon: "award" as const,
  },
];

export interface MembershipTier {
  id: string;
  duration: string;
  badge?: string;
  price: string;
  perPeriod: string;
  savingsNote: string;
  features: string[];
  featured?: boolean;
  ctaLabel: string;
  whatsappMessage: string;
}

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: "1-month",
    duration: "1 Month",
    price: "₹1,500",
    perPeriod: "/ month",
    savingsNote: "₹50 / day • Flexible monthly plan",
    features: [
      "Full access to gym, cardio & spin studio",
      "Starter workout plan & trainer support",
      "Zero hidden joining charges",
    ],
    ctaLabel: "Book 1 Month",
    whatsappMessage:
      "Hi Olympus Arena! I want to join the 1 Month plan (₹1,500) at Scheme No 94, Indore.",
  },
  {
    id: "3-months",
    duration: "3 Months",
    badge: "Popular",
    price: "₹3,999",
    perPeriod: "/ 3 months",
    savingsNote: "₹44 / day • Save ₹501",
    features: [
      "Full access to gym, cardio & spin studio",
      "Goal-based workout & diet guidance",
      "Regular form & weight check-ins",
    ],
    ctaLabel: "Book 3 Months",
    whatsappMessage:
      "Hi Olympus Arena! I want to join the 3 Months plan (₹3,999) at Scheme No 94, Indore.",
  },
  {
    id: "6-months",
    duration: "6 Months",
    badge: "Best Value",
    price: "₹6,999",
    perPeriod: "/ 6 months",
    savingsNote: "₹39 / day • Save ₹2,001",
    features: [
      "Full access to gym, cardio & spin studio",
      "Custom muscle gain or fat loss plan",
      "Simple home-style diet tips included",
    ],
    featured: true,
    ctaLabel: "Claim 6 Months",
    whatsappMessage:
      "Hi Olympus Arena! I want to claim the 6 Months plan (₹6,999) at Scheme No 94, Indore.",
  },
  {
    id: "12-months",
    duration: "Yearly",
    badge: "Max Savings",
    price: "₹11,999",
    perPeriod: "/ 12 months",
    savingsNote: "₹33 / day • Save ₹6,001",
    features: [
      "Full access to gym, cardio & spin studio",
      "Updated workout plan every 3 months",
      "Lowest price all year round",
    ],
    ctaLabel: "Claim Yearly",
    whatsappMessage:
      "Hi Olympus Arena! I want to join the Yearly plan (₹11,999) at Scheme No 94, Indore.",
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  tag: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "01",
    question: "Can I try the gym before paying?",
    answer:
      "Yes. Message +91 99811 98106 on WhatsApp or tap Book Free Trial to visit Olympus Arena for a free workout session first.",
    tag: "Free Trial",
  },
  {
    id: "02",
    question: "Where is Olympus Arena Gym located?",
    answer:
      "291 EB, right behind Bombay Chemist, EB Sector, Scheme No 94, Indore 452010. Easy access and parking off Ring Road.",
    tag: "Location",
  },
  {
    id: "03",
    question: "Can beginners join without experience?",
    answer:
      "Yes. Trainers guide you from day one on machine setup, right exercise form, and a simple starter plan at no extra cost.",
    tag: "Beginners",
  },
  {
    id: "04",
    question: "What are the daily gym timings?",
    answer:
      "Morning 5:30 AM to 11:30 AM and Evening 4:00 PM to 10:30 PM, plus Sunday morning hours from 7:00 AM to 12:00 PM.",
    tag: "Timings",
  },
  {
    id: "05",
    question: "Do all plans include cardio, spin & trainer help?",
    answer:
      "Yes. Whether you pick 1 Month, 3 Months, 6 Months, or Yearly, you get full access to strength machines, cardio, spin studio, and floor trainers.",
    tag: "Full Access",
  },
];

export const GYM_GALLERY = [
  {
    src: "/images/gym-1.jpg",
    title: "Dumbbell Bay",
  },
  {
    src: "/images/gym-2.jpg",
    title: "Cable Crossover",
  },
  {
    src: "/images/gym-3.jpg",
    title: "Strength Machines",
  },
  {
    src: "/images/gym-5.jpg",
    title: "Barbell & Racks",
  },
  {
    src: "/images/gym-6.jpg",
    title: "Spin & Group Studio",
  },
  {
    src: "/images/gym-7.jpg",
    title: "Lat & Stretch Zone",
  },
  {
    src: "/images/gym-4.jpg",
    title: "Cardio & Treadmill Zone",
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "Joining Olympus Arena kept me consistent every day. Clean machines, great music, and trainers behind Bombay Chemist who genuinely help with your form.",
    author: "Raghav Sharma",
    role: "Member • Scheme No 94, Indore",
    result: "Muscle Gain",
  },
  {
    quote:
      "Very comfortable vibe for both beginners and regular gym members. Clean floor, good weights, and helpful staff.",
    author: "Ananya Verma",
    role: "Member • Indore",
    result: "Weight Loss",
  },
];
