import type { Metadata } from "next";
import Image from "next/image";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import SiteLink from "../components/SiteLink";

const deliverables = [
  {
    number: "01",
    title: "Strategy & Structure",
    copy: "Plan the pages, user paths, messaging, and calls to action before design decisions start competing for attention.",
    tags: ["Sitemap", "Conversion paths"],
    accent: "peach",
  },
  {
    number: "02",
    title: "UX & Visual Design",
    copy: "Create a polished, accessible experience that makes the business easier to understand and the next step easier to take.",
    tags: ["Responsive UX", "Brand system"],
    accent: "blue",
  },
  {
    number: "03",
    title: "Website Development",
    copy: "Build a flexible, scalable website your team can manage without sacrificing performance, structure, or visual quality.",
    tags: ["Performance", "Scalability"],
    accent: "purple",
  },
  {
    number: "04",
    title: "SEO Foundations",
    copy: "Launch with clean architecture, strong page hierarchy, useful metadata, schema, and technical essentials already in place.",
    tags: ["Technical SEO", "Schema"],
    accent: "lime",
  },
  {
    number: "05",
    title: "Analytics & Leads",
    copy: "Track calls, forms, and meaningful actions so the website can be evaluated by business results instead of traffic alone.",
    tags: ["GA4", "Conversion tracking"],
    accent: "mint",
  },
  {
    number: "06",
    title: "Launch & Support",
    copy: "Move into launch with testing, training, and a clear plan for updates, optimization, hosting, and ongoing improvements.",
    tags: ["Quality assurance", "Support"],
    accent: "rose",
  },
];

const process = [
  ["01", "Discover", "We clarify your audience, offers, priorities, current limitations, and the actions the website needs to support."],
  ["02", "Plan", "We organize the sitemap, content hierarchy, page goals, and user journeys before visual design begins."],
  ["03", "Design & build", "We shape the interface, develop the site, and connect content, search, accessibility, and conversion requirements."],
  ["04", "Launch & improve", "We test the experience, prepare tracking, launch carefully, and use real behavior to guide future improvements."],
];

const audiences = [
  "Local businesses ready to look established",
  "Companies whose website no longer reflects the brand",
  "Service businesses losing leads to poor usability",
  "Teams that need SEO and marketing built into the site",
];

const selectionCriteria = [
  {
    title: "Starts with business goals",
    copy: "A good web designer should ask about customers, services, sales goals, and the actions the website needs to support before discussing colors or layouts.",
  },
  {
    title: "Shows relevant, real work",
    copy: "Review live examples for clear messaging, mobile usability, service pathways, and calls to action—not just polished screenshots in a portfolio.",
  },
  {
    title: "Connects design and search",
    copy: "The sitemap, content hierarchy, performance, metadata, schema, and internal links should be planned with the design instead of added after launch.",
  },
  {
    title: "Defines scope and ownership",
    copy: "You should understand what is included, who supplies content, how feedback works, who owns the finished site, and what support is available after launch.",
  },
];

const faqs = [
  {
    question: "How much does a Tampa web designer cost?",
    answer: "Website pricing depends on the number of pages, content needs, custom functionality, integrations, design complexity, and the condition of the current site. We define the business goals and scope first, then provide a clear project estimate rather than forcing every company into the same package.",
  },
  {
    question: "What should I look for when hiring a web designer in Tampa?",
    answer: "Look for a partner who can explain how strategy, content, user experience, mobile performance, search foundations, conversion paths, and measurement fit together. Review real work, ask what is included in the scope, confirm who owns the finished website, and understand how support works after launch.",
  },
  {
    question: "Do you create custom websites or use templates?",
    answer: "We shape the website around the business, audience, content, and conversion goals. The underlying technology can vary, but the structure, messaging, visual system, and customer paths should not feel like a generic template with a logo added to it.",
  },
  {
    question: "Is SEO included in a web design project?",
    answer: "Every build considers site architecture, headings, metadata, performance, mobile usability, crawlability, internal linking, and schema opportunities. Ongoing SEO strategy, content production, and authority building can be added when the business needs continued search growth after launch.",
  },
  {
    question: "How long does a website project take?",
    answer: "Timing depends on page count, content readiness, functionality, integrations, and feedback speed. Most business websites require several weeks, while larger or more complex projects need a longer schedule. We establish milestones and responsibilities before the project begins.",
  },
  {
    question: "Can you help with website copy, hosting, and maintenance?",
    answer: "Yes. Content strategy and copywriting can be included so the message and design develop together. Hosting, updates, maintenance, troubleshooting, and ongoing improvements can also be included after launch.",
  },
];

export const metadata: Metadata = {
  title: "Tampa Web Design Company | Custom Websites | Velvet Ink Media",
  description:
    "Custom Tampa web design and website development focused on UX, search visibility, performance, and generating qualified leads.",
  alternates: { canonical: "https://velvetinkmedia.com/web-design" },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://velvetinkmedia.com/#website",
      url: "https://velvetinkmedia.com/",
      name: "Velvet Ink Media",
      publisher: { "@id": "https://velvetinkmedia.com/#organization" },
    },
    {
      "@type": "Organization",
      "@id": "https://velvetinkmedia.com/#organization",
      name: "Velvet Ink Media",
      url: "https://velvetinkmedia.com/",
      telephone: "+1-813-797-5515",
      address: {
        "@type": "PostalAddress",
        streetAddress: "1101 E Cumberland Ave #201H",
        addressLocality: "Tampa",
        addressRegion: "FL",
        postalCode: "33602",
        addressCountry: "US",
      },
    },
    {
      "@type": "WebPage",
      "@id": "https://velvetinkmedia.com/web-design#page",
      url: "https://velvetinkmedia.com/web-design",
      name: "Tampa Web Design Company | Custom Websites | Velvet Ink Media",
      description: metadata.description,
      about: { "@id": "https://velvetinkmedia.com/web-design#service" },
      isPartOf: { "@id": "https://velvetinkmedia.com/#website" },
    },
    {
      "@type": "Service",
      "@id": "https://velvetinkmedia.com/web-design#service",
      name: "Tampa Web Design and Website Development",
      serviceType: "Web design and website development",
      url: "https://velvetinkmedia.com/web-design",
      provider: { "@id": "https://velvetinkmedia.com/#organization" },
      areaServed: {
        "@type": "City",
        name: "Tampa",
        containedInPlace: { "@type": "State", name: "Florida" },
      },
      description: metadata.description,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://velvetinkmedia.com/" },
        { "@type": "ListItem", position: 2, name: "Web Design", item: "https://velvetinkmedia.com/web-design" },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://velvetinkmedia.com/web-design#faq",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ],
};

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 44 20">
      <path d="M1 10h39M32 2l8 8-8 8" />
    </svg>
  );
}

function HjsProofVisual() {
  return (
    <div className="wds-proof-browser wds-proof-hjs" aria-label="Hacker, Johnson and Smith website interface preview">
      <div className="wds-proof-browser-bar"><i /><i /><i /><span>hackerjohnson.com</span></div>
      <div className="wds-proof-hjs-page">
        <header><strong>HJS</strong><span>Services&nbsp;&nbsp; Industries&nbsp;&nbsp; About</span></header>
        <small>Tampa accounting expertise</small>
        <h4>Clarity for complex financial decisions.</h4>
        <p>Audit, tax, and advisory services organized around the client&apos;s next question.</p>
      </div>
    </div>
  );
}

function MobilityProofVisual() {
  return (
    <div className="wds-proof-browser wds-proof-mobility" aria-label="Mobility Florida website interface preview">
      <div className="wds-proof-browser-bar"><i /><i /><i /><span>mobilityfl.com</span></div>
      <div className="wds-proof-mobility-page">
        <header><strong>Mobility Florida</strong><span>Wheelchair-accessible vehicles</span></header>
        <small>Choose your path</small>
        <h4>Start with what you need to do.</h4>
        <div><b>Shop vans</b><b>Value a trade</b><b>Get expert help</b></div>
      </div>
    </div>
  );
}

export default function WebDesignPage() {
  return (
    <main className="web-design-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <SiteHeader current="web-design" />

      <section className="wds-hero">
        <div className="wds-hero-copy">
          <p className="eyebrow">Tampa web design &amp; website development</p>
          <h1>Tampa web design <span>built to work harder.</span></h1>
          <p className="wds-lead">
            Velvet Ink Media designs custom, conversion-focused websites for
            Tampa businesses. We combine strategy, UX, website development,
            SEO foundations, and analytics to create websites that are easier
            to find, trust, and act on.
          </p>
          <div className="hero-actions">
            <SiteLink className="button button-purple" href="/contact">Start a Website Project</SiteLink>
            <SiteLink className="button button-outline" href="#approach">See Our Approach</SiteLink>
          </div>
          <ul className="wds-hero-points" aria-label="Web design benefits">
            <li>Strategy first</li><li>Built for search</li><li>Made to convert</li>
          </ul>
        </div>

        <div className="wds-hero-visual" aria-label="Responsive website design interface featuring Citrus Demolition">
          <div className="wds-grid" aria-hidden="true" />
          <div className="wds-browser">
            <div className="wds-browser-chrome"><span /><span /><span /><b>citrusdemolition.com</b></div>
            <div className="wds-browser-page wds-browser-page-client">
              <Image
                src="/work/citrus-demolition-homepage.webp"
                alt="Citrus Demolition and Land Clearing website designed by Velvet Ink Media"
                fill
                sizes="(max-width: 760px) 90vw, (max-width: 1160px) 75vw, 48vw"
                priority
              />
            </div>
          </div>
          <div className="wds-mobile-frame">
            <div className="wds-mobile-speaker" />
            <div className="wds-mobile-screen"><strong>V</strong><i /><i /><span>Let&apos;s talk</span></div>
          </div>
          <div className="wds-performance-card"><small>Page performance</small><strong>96</strong><span>Fast, clear, responsive</span></div>
        </div>
      </section>

      <section className="lse-context wds-context" id="approach">
        <div className="lse-context-heading">
          <p className="eyebrow">Tampa web design services</p>
          <h2>Tampa web design services built around your business.</h2>
        </div>
        <div className="lse-context-copy">
          <p>
            As a Tampa web design company, we connect strategy, custom design,
            website development, and search foundations into one focused system.
            The result is a faster, clearer website that supports your marketing
            and helps qualified visitors take the next step.
          </p>
          <div className="wds-tampa-service-grid">
            <article>
              <span>01</span>
              <h3>Strategy &amp; UX</h3>
              <p>We organize messaging, pages, and user journeys around what Tampa customers need to understand before they contact you.</p>
            </article>
            <article>
              <span>02</span>
              <h3>Custom Website Development</h3>
              <p>Our Tampa website development work prioritizes responsive layouts, accessibility, speed, and a flexible foundation for growth.</p>
            </article>
            <article>
              <span>03</span>
              <h3>Search &amp; Conversion</h3>
              <p>SEO structure, schema opportunities, analytics, forms, and focused calls to action help turn visibility into measurable leads.</p>
            </article>
          </div>
          <SiteLink className="capability-button" href="#deliverables">See What&apos;s Included <ArrowIcon /></SiteLink>
        </div>
      </section>

      <section className="lse-services wds-deliverables" id="deliverables">
        <div className="lse-section-heading">
          <div><p className="eyebrow">What every website includes</p><h2>Design, structure, and performance working together.</h2></div>
          <p>Every decision should support usability, credibility, visibility, or conversion. If it does none of those things, it is probably decoration.</p>
        </div>
        <div className="lse-service-grid">
          {deliverables.map((item) => (
            <article className={`lse-service-card ${item.accent}`} key={item.number}>
              <div className="lse-service-top"><span>{item.number}</span><i aria-hidden="true" /></div>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
              <ul>{item.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section className="wds-proof-section" aria-labelledby="wds-proof-heading">
        <div className="wds-proof-heading">
          <p className="eyebrow">Selected client work</p>
          <h2 id="wds-proof-heading">Web design work for Tampa Bay businesses.</h2>
          <p>Real projects across Tampa Bay and Florida show how strategy, design, development, search, and conversion planning come together around different customer journeys.</p>
        </div>

        <div className="wds-proof-grid">
          <article className="wds-proof-card wds-proof-card-featured">
            <div className="wds-proof-browser wds-proof-citrus">
              <div className="wds-proof-browser-bar"><i /><i /><i /><span>citrusdemolition.com</span></div>
              <div className="wds-proof-citrus-image">
                <Image
                  src="/work/citrus-demolition-homepage.webp"
                  alt="Citrus Demolition and Land Clearing website designed by Velvet Ink Media"
                  fill
                  sizes="(max-width: 760px) 92vw, 82vw"
                />
              </div>
            </div>
            <div className="wds-proof-copy">
              <p className="eyebrow">Construction · Web design · Service-area content</p>
              <h3>Citrus Demolition &amp; Land Clearing</h3>
              <p>A direct, service-led website that makes demolition, land clearing, licensing, and estimate requests easy to understand.</p>
              <p className="wds-proof-outcome"><strong>Outcome</strong> A clearer path from local service need to a qualified estimate request.</p>
              <SiteLink className="wds-proof-case-link" href="/work/citrus-demolition">View the Citrus Demolition Case Study</SiteLink>
            </div>
          </article>

          <article className="wds-proof-card">
            <HjsProofVisual />
            <div className="wds-proof-copy">
              <p className="eyebrow">Accounting · Website strategy · UX · SEO</p>
              <h3>Hacker, Johnson &amp; Smith</h3>
              <p>Specialized accounting services reorganized into a clearer, more authoritative experience for prospective clients.</p>
              <p className="wds-proof-outcome"><strong>Outcome</strong> Stronger service pathways and a scalable foundation for search growth.</p>
            </div>
          </article>

          <article className="wds-proof-card">
            <MobilityProofVisual />
            <div className="wds-proof-copy">
              <p className="eyebrow">Mobility vehicles · Web strategy · Local SEO</p>
              <h3>Mobility Florida</h3>
              <p>A complex buying journey organized around inventory, trade-ins, accessibility needs, and expert assistance.</p>
              <p className="wds-proof-outcome"><strong>Outcome</strong> Clearer routes for local shoppers, remote buyers, and ongoing search discovery.</p>
            </div>
          </article>
        </div>

        <div className="wds-proof-actions">
          <SiteLink className="button button-purple" href="/contact">Discuss Your Website Project</SiteLink>
          <SiteLink className="button button-outline" href="/work">View More Client Work</SiteLink>
        </div>
      </section>

      <section className="wds-experience-section">
        <div className="wds-experience-copy">
          <p className="eyebrow">What a better website changes</p>
          <h2>Make the right information easier to find and act on.</h2>
          <p>
            A strong website reduces hesitation. Visitors can understand what
            you do, confirm that you serve them, see why they should trust you,
            and take the next step without fighting the interface.
          </p>
          <ul><li>Clear service and audience pathways</li><li>Stronger visual hierarchy</li><li>Fewer conversion dead ends</li><li>Better mobile usability</li></ul>
        </div>
        <div className="wds-flow-board" aria-label="Website customer journey">
          <p>One clear customer path</p>
          <div><span>01</span><strong>Understand</strong><small>What you do and who you help</small></div>
          <i aria-hidden="true" />
          <div><span>02</span><strong>Trust</strong><small>Why your business is the right fit</small></div>
          <i aria-hidden="true" />
          <div><span>03</span><strong>Act</strong><small>Call, request, schedule, or buy</small></div>
        </div>
      </section>

      <section className="wds-foundation-section">
        <div className="wds-foundation-copy">
          <p className="eyebrow">SEO, GEO &amp; AEO foundations</p>
          <h2>Build a website search engines and AI systems can understand.</h2>
          <p>
            Good design is not separate from visibility. Clear site architecture,
            useful content, semantic structure, schema, internal linking, and
            strong page experiences help customers and discovery platforms make
            sense of the business.
          </p>
          <SiteLink className="button button-purple" href="/local-seo">Explore Local SEO</SiteLink>
        </div>
        <div className="wds-foundation-stack" aria-label="Website visibility foundations">
          <article><span>01</span><div><strong>Technical clarity</strong><small>Performance, crawlability, schema, clean structure</small></div></article>
          <article><span>02</span><div><strong>Useful content</strong><small>Clear services, answers, proof, local relevance</small></div></article>
          <article><span>03</span><div><strong>Conversion experience</strong><small>Accessible pages, focused journeys, measurable actions</small></div></article>
          <strong className="wds-foundation-result">A stronger foundation for every channel</strong>
        </div>
      </section>

      <section className="lse-process wds-process">
        <div className="lse-section-heading">
          <div><p className="eyebrow">Our web design process</p><h2>Structure first. Design with purpose. Launch with confidence.</h2></div>
          <p>You will know what is happening, what decisions are being made, and how each stage supports the finished website.</p>
        </div>
        <div className="lse-process-grid">
          {process.map(([number, title, copy]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}
        </div>
      </section>

      <section className="wds-choice-section">
        <div className="wds-choice-heading"><p className="eyebrow">What does your business need?</p><h2>A redesign and a new website solve different starting problems.</h2></div>
        <div className="wds-choice-grid">
          <article className="redesign"><span>01</span><h3>Website Redesign</h3><p>Best when the business, offers, or audience are established but the current site is dated, confusing, slow, or failing to support growth.</p><ul><li>Preserve what still works</li><li>Restructure weak journeys</li><li>Improve design and performance</li></ul></article>
          <article className="new-build"><span>02</span><h3>New Website</h3><p>Best when you are launching, repositioning, combining brands, or starting with a site that cannot support the strategy you need.</p><ul><li>Build the system from the ground up</li><li>Plan content and structure together</li><li>Create room for future growth</li></ul></article>
        </div>
      </section>

      <section className="wds-designer-section" aria-labelledby="wds-designer-heading">
        <div className="wds-designer-heading">
          <p className="eyebrow">Choosing the right partner</p>
          <h2 id="wds-designer-heading">What to look for in a Tampa web designer.</h2>
          <p>A strong portfolio matters, but the working relationship and decision process matter just as much. Use these questions to compare potential partners on substance instead of style alone.</p>
          <SiteLink className="button button-purple" href="/blog/how-to-choose-a-web-designer-in-tampa">Read the Tampa Web Designer Guide</SiteLink>
        </div>
        <div className="wds-designer-grid">
          {selectionCriteria.map((item, index) => (
            <article key={item.title}>
              <span>0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="lse-fit-section wds-fit-section">
        <div className="lse-fit-copy">
          <p className="eyebrow">Who we help</p>
          <h2>Built for businesses ready to make the website count.</h2>
          <p>A redesign makes sense when the website has become a bottleneck for visibility, credibility, lead generation, or day-to-day marketing.</p>
        </div>
        <ul className="lse-fit-list">{audiences.map((audience, index) => <li key={audience}><span>0{index + 1}</span>{audience}</li>)}</ul>
      </section>

      <section className="lse-faq wds-faq">
        <div className="lse-faq-heading"><p className="eyebrow">Tampa web design FAQs</p><h2>What businesses ask before hiring a web designer.</h2></div>
        <div className="lse-faq-list">
          {faqs.map((faq) => <details key={faq.question}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}
        </div>
      </section>

      <SiteFooter variant="web-design" />
    </main>
  );
}
