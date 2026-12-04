import type { Metadata } from "next";
import Image from "next/image";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import SiteLink from "../components/SiteLink";

const articles = [
  {
    category: "Web Design",
    date: "December 4, 2026",
    readTime: "11 min read",
    title: "How to Choose a Web Designer in Tampa: 10 Questions to Ask",
    excerpt: "Compare web design partners by their strategy, process, SEO foundations, ownership terms, support, and connection to real business goals.",
    image: "/work/citrus-demolition-homepage.webp",
    alt: "Responsive service-business website created for a Florida client",
    accent: "peach",
    href: "/blog/how-to-choose-a-web-designer-in-tampa",
  },
  {
    category: "Local Rankings",
    date: "October 26, 2026",
    readTime: "12 min read",
    title: "Why Google Maps Rankings Change Across Tampa Neighborhoods",
    excerpt: "See why map visibility changes from one Tampa neighborhood to another and how grid tracking reveals your real local reach.",
    image: "/insights/google-maps-rankings-tampa-neighborhoods.webp",
    alt: "Tampa-inspired aerial map with neighborhood ranking zones and colorful location pins",
    accent: "blue",
    href: "/blog/google-maps-rankings-tampa-neighborhoods",
  },
  {
    category: "SEO + GEO + AEO",
    date: "August 15, 2026",
    readTime: "15 min read",
    title: "Local SEO for AI Search: How Local Businesses Get Mentioned",
    excerpt: "Make your business easier for ChatGPT, Gemini, Google AI Overviews, and traditional search to discover, understand, verify, and cite.",
    image: "/insights/local-seo-ai-search-featured.webp",
    alt: "Tampa neighborhood storefronts marked for local discovery",
    accent: "lime",
    href: "/blog/local-seo-for-ai-search",
  },
  {
    category: "Local SEO Measurement",
    date: "August 15, 2026",
    readTime: "14 min read",
    title: "How to Measure Local SEO Success: 12 Metrics That Actually Matter",
    excerpt: "Connect map visibility, Business Profile activity, website behavior, qualified leads, and revenue in one practical scorecard.",
    image: "/insights/local-seo-metrics-featured.webp",
    alt: "Local SEO strategist reviewing map visibility and conversion performance",
    accent: "purple",
    href: "/blog/how-to-measure-local-seo-success",
  },
  {
    category: "Local SEO Strategy",
    date: "August 15, 2026",
    readTime: "16 min read",
    title: "Local SEO Domination: A Step-by-Step Strategy",
    excerpt: "Build a connected local search system around your website, Business Profile, reviews, content, authority, and measurement.",
    image: "/insights/local-seo-domination-connected-system.webp",
    alt: "Photorealistic Tampa storefront surrounded by connected local SEO strategy markers",
    accent: "blue",
    href: "/blog/local-seo-domination-step-by-step-strategy",
  },
  {
    category: "SEO + GEO + AEO",
    date: "August 2, 2026",
    readTime: "9 min read",
    title: "How search is changing for local businesses",
    excerpt: "What changes, what stays the same, and where local businesses should focus as AI-generated answers reshape discovery.",
    image: "/insights/how-search-is-changing-local-businesses.webp",
    alt: "Traditional search branching into Maps, reviews, voice search, and AI discovery around a Tampa storefront",
    accent: "purple",
    href: "/blog/how-search-is-changing-for-local-businesses",
  },
  {
    category: "Local SEO",
    date: "August 27, 2026",
    readTime: "12 min read",
    title: "Google Business Profile Optimization: A Practical Checklist",
    excerpt: "Make your profile accurate, useful, and easier for local customers to choose with a practical, customer-first review process.",
    image: "/insights/google-business-profile-optimization-featured.png",
    alt: "Small-business owner reviewing profile details in a bright independent shop",
    accent: "purple",
    href: "/blog/google-business-profile-optimization",
  },
  {
    category: "Search Strategy",
    date: "August 27, 2026",
    readTime: "13 min read",
    title: "SEO vs. Google Ads: Where Should a Business Invest First?",
    excerpt: "Compare timing, control, durability, conversion readiness, and measurement to choose the right search investment for your next move.",
    image: "/insights/seo-vs-google-ads.webp",
    alt: "Business owner reviewing search marketing performance on a laptop",
    accent: "lime",
    href: "/blog/seo-vs-google-ads",
  },
  {
    category: "Content Strategy",
    date: "June 26, 2026",
    readTime: "7 min read",
    title: "What makes a service page rank in Tampa?",
    excerpt: "Build service pages around customer intent, useful local context, and a clear reason to take the next step.",
    image: "/insights/service-page-strategy.webp",
    alt: "Content strategist planning a local service page",
    accent: "peach",
    href: "#featured",
  },
  {
    category: "Web Design",
    date: "June 18, 2026",
    readTime: "5 min read",
    title: "Why website speed still matters for local leads",
    excerpt: "Slow pages create friction before a visitor ever reaches the form, phone number, or primary offer.",
    image: "/insights/website-speed.webp",
    alt: "Marketer reviewing website performance results on a laptop",
    accent: "mint",
    href: "#featured",
  },
  {
    category: "Analytics",
    date: "June 10, 2026",
    readTime: "9 min read",
    title: "How to track which marketing channels produce leads",
    excerpt: "Move beyond traffic totals by connecting calls, forms, and qualified conversations to their source.",
    image: "/insights/marketing-attribution.webp",
    alt: "Marketing analyst reviewing lead attribution data",
    accent: "rose",
    href: "#featured",
  },
];

export const metadata: Metadata = {
  title: "Digital Marketing Insights | Velvet Ink Media",
  description:
    "Practical guidance on local SEO, GEO, AEO, web design, paid media, content, and analytics for Tampa businesses.",
  alternates: { canonical: "https://velvetinkmedia.com/blog" },
};

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 44 20">
      <path d="M1 10h39M32 2l8 8-8 8" />
    </svg>
  );
}

export default function BlogPage() {
  return (
    <main className="blog-page">
      <SiteHeader current="blog" />

      <section className="blog-hero">
        <div className="blog-hero-grid" aria-hidden="true" />
        <div>
          <p className="eyebrow">Marketing insights for Tampa businesses</p>
          <h1>Practical ideas.<br /><span>Clear next moves.</span></h1>
        </div>
        <div className="blog-hero-copy">
          <p>Straightforward guidance on websites, local search, AI visibility, advertising, content, and the decisions that connect them.</p>
          <div className="blog-topics" aria-label="Topics covered"><span>Local SEO</span><span>GEO &amp; AEO</span><span>Web Design</span><span>Paid Media</span><span>Analytics</span></div>
        </div>
      </section>

      <section className="blog-featured" id="featured">
        <figure className="blog-featured-image">
          <SiteLink className="blog-featured-image-link" href="/blog/why-local-search-rankings-dropped" aria-label="Read Why Your Local Search Rankings Dropped">
            <Image src="/insights/local-ranking-drop-featured.webp" width={1672} height={941} alt="Local SEO strategist diagnosing a decline in local search visibility" preload />
          </SiteLink>
          <figcaption><span>Featured</span><strong>Ranking recovery</strong></figcaption>
        </figure>
        <article className="blog-featured-copy">
          <div className="blog-article-meta"><span>Local Ranking Recovery</span><span>August 15, 2026 · 15 min read</span></div>
          <h2><SiteLink href="/blog/why-local-search-rankings-dropped">Why Your Local Search Rankings Dropped: 10 Causes and How to Recover</SiteLink></h2>
          <p>Confirm the decline, diagnose the most likely cause, and choose a recovery action without making the problem worse.</p>
          <SiteLink className="blog-read-button" href="/blog/why-local-search-rankings-dropped">Read the Featured Article <ArrowIcon /></SiteLink>
        </article>
      </section>

      <section className="blog-index" id="articles">
        <div className="blog-index-heading">
          <div><p className="eyebrow">Latest insights</p><h2>Useful marketing guidance without the noise.</h2></div>
          <p>Clear explanations and practical recommendations for business owners deciding where to focus next.</p>
        </div>
        <div className="blog-article-grid">
          {articles.map((article, index) => (
            <article className={`blog-card blog-card-${article.accent}`} key={article.title}>
              <div className="blog-card-top"><span>0{index + 1}</span><span>{article.category}</span></div>
              <figure>
                <SiteLink className="blog-card-image-link" href={article.href} aria-label={`Read ${article.title}`}>
                  <Image src={article.image} width={1672} height={941} alt={article.alt} loading="lazy" />
                </SiteLink>
              </figure>
              <div className="blog-card-body">
                <p className="blog-card-date">{article.date} · {article.readTime}</p>
                <h3><SiteLink href={article.href}>{article.title}</SiteLink></h3>
                <p>{article.excerpt}</p>
                <SiteLink className="blog-read-button blog-read-button-small" href={article.href} aria-label={`Read ${article.title}`}>Read the Article <ArrowIcon /></SiteLink>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="blog-guidance-cta">
        <div><p className="eyebrow">Need a more specific answer?</p><h2>Bring us the business problem, not a list of marketing services.</h2></div>
        <div><p>We will help you sort through the options, identify the real bottleneck, and choose a practical next step.</p><SiteLink className="button button-purple" href="/contact">Ask Velvet Ink Media</SiteLink></div>
      </section>

      <SiteFooter variant="blog" />
    </main>
  );
}
