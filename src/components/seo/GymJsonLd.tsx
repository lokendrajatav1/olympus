import { FAQ_ITEMS, GYM_INFO } from "@/lib/olympus-data";

export function GymJsonLd() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["ExerciseGym", "HealthClub", "LocalBusiness"],
    "@id": `${GYM_INFO.siteUrl}/#gym`,
    name: GYM_INFO.fullName,
    alternateName: GYM_INFO.name,
    slogan: GYM_INFO.tagline,
    description:
      "Olympus Arena Gym is a strength, cardio, spin studio, and personal training fitness club at 291 EB, behind Bombay Chemist, Scheme No 94 Sector EB, Indore.",
    url: GYM_INFO.siteUrl,
    telephone: `+91${GYM_INFO.phoneRaw}`,
    priceRange: "₹1,500 - ₹11,999",
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, UPI, Card",
    image: [
      `${GYM_INFO.siteUrl}/images/olympus-logo.jpg`,
      `${GYM_INFO.siteUrl}/images/gym-1.jpg`,
      `${GYM_INFO.siteUrl}/images/gym-3.jpg`,
      `${GYM_INFO.siteUrl}/images/gym-4.jpg`,
      `${GYM_INFO.siteUrl}/images/gym-6.jpg`,
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: GYM_INFO.postal.streetAddress,
      addressLocality: GYM_INFO.postal.locality,
      addressRegion: GYM_INFO.postal.region,
      postalCode: GYM_INFO.postal.postalCode,
      addressCountry: GYM_INFO.postal.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: GYM_INFO.geo.latitude,
      longitude: GYM_INFO.geo.longitude,
    },
    hasMap: GYM_INFO.googleMapsUrl,
    sameAs: [
      GYM_INFO.instagramUrl,
      GYM_INFO.facebookUrl,
      GYM_INFO.googleMapsUrl,
    ],
    areaServed: [
      { "@type": "Place", name: "Scheme No 94, Indore" },
      { "@type": "Place", name: "EB Sector, Indore" },
      { "@type": "Place", name: "Vijay Nagar, Indore" },
      { "@type": "Place", name: "Ring Road, Indore" },
      { "@type": "City", name: "Indore" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "05:30",
        closes: "11:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "16:00",
        closes: "22:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Sunday"],
        opens: "07:00",
        closes: "12:00",
      },
    ],
    amenityFeature: [
      {
        "@type": "LocationFeatureSpecification",
        name: "Strength Training & Dumbbells up to 60 KG",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Commercial Cardio & Treadmill Zone",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Spin Bikes & Group Fitness Studio",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Certified Personal Trainers & Diet Guidance",
        value: true,
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Gym Membership Plans",
      itemListElement: [
        {
          "@type": "Offer",
          name: "1 Month Membership Plan",
          price: "1500",
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
        },
        {
          "@type": "Offer",
          name: "3 Months Membership Plan",
          price: "3999",
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
        },
        {
          "@type": "Offer",
          name: "6 Months Membership Plan",
          price: "6999",
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
        },
        {
          "@type": "Offer",
          name: "Yearly Membership Plan",
          price: "11999",
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
        },
      ],
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
    </>
  );
}
