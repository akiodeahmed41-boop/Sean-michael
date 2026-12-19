export default function StructuredData() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Sean Michael Murphy",
    url: siteUrl,
    image: `${siteUrl}/assets/sean-murphy.png`,
    jobTitle: "Founder and investment banking professional",
    description:
      "Wall Street veteran, founder, and writer based in Dallas, Texas.",
    homeLocation: { "@type": "Place", name: "Dallas, Texas" },
    worksFor: { "@type": "Organization", name: "MedAx Capital" },
    knowsAbout: [
      "Capital markets",
      "Investment banking",
      "Entrepreneurship",
      "Leadership",
      "Life sciences investing",
    ],
    sameAs: ["https://www.linkedin.com/in/murphyseanmichael/"],
  };
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Sean Michael Murphy",
    url: siteUrl,
    description:
      "Perspectives on Wall Street, entrepreneurship, leadership, and life in Dallas.",
    publisher: { "@type": "Person", name: "Sean Michael Murphy" },
  };
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What does Sean Michael Murphy do?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "He is a Wall Street veteran, founder, and writer focused on capital markets, entrepreneurship, and life sciences.",
        },
      },
      {
        "@type": "Question",
        name: "Where is Sean Michael Murphy based?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Sean Michael Murphy is based in Dallas, Texas, after more than 30 years living and working in Manhattan.",
        },
      },
      {
        "@type": "Question",
        name: "What topics does Sean Michael Murphy write about?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "His perspectives cover Wall Street, trust in business, leadership, technology, and the changing geography of capital.",
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify([person, website, faq]) }}
    />
  );
}
