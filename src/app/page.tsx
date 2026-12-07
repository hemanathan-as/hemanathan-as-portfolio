import { PortfolioExperience } from "@/components/PortfolioExperience";
import {
  PERSON_EMAIL,
  PERSON_NAME,
  PERSON_PHONE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  SOCIAL_LINKS,
} from "@/lib/site";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: PERSON_NAME,
      jobTitle: "Full Stack Developer",
      description: SITE_DESCRIPTION,
      url: SITE_URL,
      image: `${SITE_URL}/images/hemanathan-as.png`,
      email: `mailto:${PERSON_EMAIL}`,
      telephone: PERSON_PHONE,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Thiruvannamalai",
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
      worksFor: {
        "@type": "Organization",
        name: "Data Spark AI Solutions (DSAIS)",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "RVS College of Arts and Science, Coimbatore",
      },
      sameAs: [SOCIAL_LINKS.linkedin, SOCIAL_LINKS.github],
      knowsAbout: [
        "MERN Stack",
        "MongoDB",
        "Express.js",
        "React",
        "Node.js",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "Python",
        "FastAPI",
        "PostgreSQL",
        "Redis",
        "Three.js",
        "LiveKit WebRTC",
        "LangGraph",
        "Retrieval-Augmented Generation (RAG)",
        "Docker",
        "AWS",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${SITE_URL}/#person` },
      about: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export default function HomePage() {
  return (
    <main className="flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <PortfolioExperience />
    </main>
  );
}
