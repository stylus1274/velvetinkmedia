import type { Metadata } from "next";
import Image from "next/image";
import SiteFooter from "../../components/SiteFooter";
import SiteHeader from "../../components/SiteHeader";
import SiteLink from "../../components/SiteLink";

const pageUrl = "https://velvetinkmedia.com/work/citrus-demolition";
const imageUrl = "https://velvetinkmedia.com/work/citrus-demolition-homepage.webp";

export const metadata: Metadata = {
  title: "Citrus Demolition Website Case Study | Velvet Ink Media",
  description:
    "See how Velvet Ink Media shaped a service-led demolition and land-clearing website around clear services, trust signals, service areas, and estimate requests.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Citrus Demolition Website Case Study | Velvet Ink Media",
    description:
      "A service-led website concept built to make demolition, land clearing, qualifications, and the estimate path easier to understand.",
    url: pageUrl,
    siteName: "Velvet Ink Media",
    type: "article",
    images: [{ url: imageUrl, width: 1800, height: 1107, alt: "Citrus Demolition and Land Clearing website project" }],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CreativeWork",
      "@id": `${pageUrl}#case-study`,
      name: "Citrus Demolition Website Case Study",
      headline: "A service-led website built around the estimate decision",
      url: pageUrl,
      image: imageUrl,
      dateModified: "2026-12-11",
      creator: { "@id": "https://velvetinkmedia.com/#organization" },
      about: ["Web design", "Website development", "Service-area content", "Construction marketing"],
      description: metadata.description,
    },
    {
      "@type": "Organization",
      "@id": "https://velvetinkmedia.com/#organization",
      name: "Velvet Ink Media",
      url: "https://velvetinkmedia.com/",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://velvetinkmedia.com/" },
        { "@type": "ListItem", position: 2, name: "Our Work", item: "https://velvetinkmedia.com/work" },
        { "@type": "ListItem", position: 3, name: "Citrus Demolition Website Case Study", item: pageUrl },
      ],
    },
  ],
};

const customerQuestions = [
  ["01", "Do you handle this work?", "Demolition, land clearing, hauling, and site preparation are introduced as distinct but connected needs."],
  ["02", "Do you serve my property?", "The service area is visible early, so a visitor can establish local relevance before investing more time."],
  ["03", "Are you qualified?", "Licensed, bonded, and insured language plus the Florida license number bring essential trust signals into the decision path."],
  ["04", "What should I do next?", "Estimate calls to action stay visible and specific instead of making the visitor search for a generic contact link."],
];

const decisions = [
  ["Direct message", "The opening statement names the work and explains the one-crew advantage without relying on vague marketing language."],
  ["Local context", "Citrus and Hernando counties appear near the top of the experience, keeping the message grounded in the company’s actual market."],
  ["Proof before persuasion", "Qualifications, license information, equipment, planning, hauling, and cleanup are treated as decision-making evidence."],
  ["One estimate path", "The page keeps the next step consistent: understand the scope, confirm the fit, and request a site estimate."],
];

export default function CitrusDemolitionCaseStudyPage() {
  return (
    <main className="citrus-case-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <SiteHeader current="work" />

      <section className="citrus-case-hero">
        <div className="citrus-case-hero-copy">
          <p className="eyebrow">Website case study · Construction services</p>
          <h1>A service-led website built around the <span>estimate decision.</span></h1>
          <p className="citrus-case-lead">
            Citrus Demolition &amp; Land Clearing needed a website concept that could explain the work quickly,
            establish trust, clarify the service area, and move qualified visitors toward an estimate request.
          </p>
          <div className="citrus-case-actions">
            <SiteLink className="button button-purple" href="/web-design">Explore Tampa Web Design</SiteLink>
            <SiteLink className="button button-outline" href="/contact">Discuss a Website Project</SiteLink>
          </div>
        </div>

        <div className="citrus-case-browser" aria-label="Citrus Demolition and Land Clearing homepage project preview">
          <div className="citrus-case-browser-bar"><i /><i /><i /><span>Citrus Demolition &amp; Land Clearing</span></div>
          <div className="citrus-case-browser-image">
            <Image
              src="/work/citrus-demolition-homepage.webp"
              alt="Citrus Demolition and Land Clearing homepage designed by Velvet Ink Media"
              fill
              priority
              loading="eager"
              sizes="(max-width: 760px) 92vw, 88vw"
            />
          </div>
        </div>

        <div className="citrus-case-summary" aria-label="Citrus Demolition project summary">
          <div><span>Industry</span><strong>Demolition &amp; land clearing</strong></div>
          <div><span>Market</span><strong>Citrus &amp; Hernando counties</strong></div>
          <div><span>Focus</span><strong>Web design · Service-area content</strong></div>
        </div>
      </section>

      <section className="citrus-case-brief">
        <div className="citrus-case-section-heading">
          <p className="eyebrow">The project brief</p>
          <h2>Make a complicated scope feel straightforward.</h2>
        </div>
        <div className="citrus-case-brief-grid">
          <article>
            <span>Challenge</span>
            <p>Demolition and land-clearing customers arrive with different properties, scopes, and levels of urgency. The website had to organize related services without making the work feel interchangeable.</p>
          </article>
          <article>
            <span>Strategy</span>
            <p>Lead with the service promise, establish geographic fit and qualifications early, then connect each customer need to a clear estimate path.</p>
          </article>
          <article>
            <span>Outcome</span>
            <p>A clearer route from a local service need to a qualified estimate request, supported by visible proof and practical project language.</p>
          </article>
        </div>
      </section>

      <section className="citrus-case-questions">
        <div className="citrus-case-section-heading">
          <p className="eyebrow">Information architecture</p>
          <h2>Answer the questions that control the next click.</h2>
          <p>The experience is organized around the decisions a property owner or project lead needs to make before requesting an estimate.</p>
        </div>
        <div className="citrus-case-question-list">
          {customerQuestions.map(([number, question, answer]) => (
            <article key={number}>
              <span>{number}</span>
              <h3>{question}</h3>
              <p>{answer}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="citrus-case-design">
        <div className="citrus-case-design-visual">
          <Image
            src="/work/citrus-demolition-homepage.webp"
            alt="Service-led layout and estimate calls to action on the Citrus Demolition website project"
            fill
            sizes="(max-width: 900px) 100vw, 54vw"
          />
        </div>
        <div className="citrus-case-design-copy">
          <p className="eyebrow">Design decisions</p>
          <h2>Proof belongs inside the customer journey.</h2>
          <div className="citrus-case-decision-list">
            {decisions.map(([title, copy], index) => (
              <article key={title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div><h3>{title}</h3><p>{copy}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="citrus-case-foundation">
        <div>
          <p className="eyebrow">A connected foundation</p>
          <h2>Built to support more than one landing page.</h2>
        </div>
        <p>The structure creates room for individual service pages, project proof, service-area content, useful FAQs, and educational articles—all connected through clear navigation and a consistent estimate path.</p>
        <ul>
          <li>Service-specific customer paths</li>
          <li>Project and qualification proof</li>
          <li>Local service-area relevance</li>
          <li>Mobile-first estimate actions</li>
        </ul>
      </section>

      <section className="citrus-case-next">
        <p className="eyebrow">Planning a stronger website?</p>
        <h2>See how our <SiteLink href="/web-design">Tampa web design services</SiteLink> connect message, structure, search, and conversion.</h2>
        <div className="citrus-case-actions">
          <SiteLink className="button button-purple" href="/contact">Start a Website Project</SiteLink>
          <SiteLink className="button button-outline" href="/work">View More Client Work</SiteLink>
        </div>
      </section>

      <SiteFooter variant="work" />
    </main>
  );
}
