import { Hero } from "@/components/Hero";
import { Ranking } from "@/components/Ranking";
import { ComparisonTable } from "@/components/ComparisonTable";
import { SelfAssessmentWidget } from "@/components/SelfAssessmentWidget";
import { EditorialGuide } from "@/components/EditorialGuide";
import { FaqSection } from "@/components/FaqSection";
import { OPERATORS, SITE_CONFIG } from "@/data/operators";

export default function HomePage() {
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Classement officiel et comparatif des plateformes de jeux en ligne agréées ANJ en France",
    description: "Guide comparatif indépendant des meilleurs sites de paris sportifs, poker et turf légaux en France",
    itemListElement: OPERATORS.map((op, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: op.name,
      url: op.ctaUrl,
    })),
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.brand,
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}/favicon.svg`,
    email: SITE_CONFIG.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.publisher.address,
      addressCountry: "FR",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />

      <Hero />
      <Ranking />
      <ComparisonTable />
      <SelfAssessmentWidget />
      <EditorialGuide />
      <FaqSection />
    </>
  );
}
