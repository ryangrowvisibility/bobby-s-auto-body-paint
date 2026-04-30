export default function Schema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "AutoBodyShop",
    name: "Bobby's Auto Body & Paint",
    image: "",
    "@id": "https://bobbys-auto-body-paint.com",
    telephone: "+1-559-453-7051",
    address: {
      "@type": "PostalAddress",
      streetAddress: "1229 N Sierra Vista Ave",
      addressLocality: "Fresno",
      addressRegion: "CA",
      postalCode: "93703",
      addressCountry: "US",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "27",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "17:00",
      },
    ],
    areaServed: "Fresno County, CA",
    sameAs: [
      "https://www.facebook.com/BobbysAutoBodyPaint/",
      "https://www.yelp.com/biz/bobbys-auto-body-and-paint-fresno",
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
