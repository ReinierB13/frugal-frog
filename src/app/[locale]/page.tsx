import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import ArticleCard from "@/components/ArticleCard";
import NewsletterForm from "@/components/NewsletterForm";
import { locales, type Locale } from "@/i18n/locales";
import { getT } from "@/i18n/translations";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

interface Props {
  params: Promise<{ locale: string }>;
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();

  const loc = locale as Locale;
  const t = getT(loc);
  const allPosts = getAllPosts(loc);
  const featuredPost = allPosts.find((p) => p.featured) ?? allPosts[0];
  const recentPosts = allPosts.filter((p) => p.slug !== featuredPost?.slug).slice(0, 6);

  const categoryEntries = Object.entries(t.home.categoryLabels);
  const categoryIcons: Record<string, string> = {
    courses: "🛒",
    recettes: "🍲",
    diy: "🏺",
    "zero-dechet": "♻️",
    marches: "🌿",
    budget: "🏦",
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-frog-green-dark text-frog-cream py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="text-6xl mb-4">🐸</div>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4 leading-tight">
            {t.home.heroTitle}{" "}
            <span className="text-frog-terracotta">{t.home.heroTitleAccent}</span>
          </h1>
          <p className="font-sans text-lg text-frog-green-light mb-8 max-w-2xl mx-auto">
            {t.home.heroSubtitle}
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href={`/${loc}/blog`} className="btn-primary">{t.home.readArticles}</Link>
            <Link href={`/${loc}/search`} className="btn-secondary">{t.home.searchBtn}</Link>
          </div>
        </div>
      </section>

      {/* Category pills */}
      <section className="bg-frog-cream-dark border-b border-frog-cream-dark py-5">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {categoryEntries.map(([slug, label]) => (
              <Link
                key={slug}
                href={`/${loc}/categories/${slug}`}
                className="flex items-center gap-1.5 bg-white border border-frog-cream-dark text-frog-green-dark
                           font-sans text-sm font-medium px-4 py-2 rounded-full hover:bg-frog-green
                           hover:text-white hover:border-frog-green transition-colors duration-150"
              >
                <span>{categoryIcons[slug]}</span>
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-12">
        {/* Featured article */}
        {featuredPost && (
          <section className="mb-14">
            <div className="flex items-center gap-3 mb-5">
              <h2 className="section-title">{t.home.featuredTitle}</h2>
              <span className="h-px flex-1 bg-frog-cream-dark hidden md:block" />
            </div>
            <ArticleCard post={featuredPost} locale={loc} t={t} featured />
          </section>
        )}

        {/* Recent articles */}
        {recentPosts.length > 0 && (
          <section className="mb-14">
            <div className="flex items-center justify-between mb-5">
              <h2 className="section-title">{t.home.recentTitle}</h2>
              <Link href={`/${loc}/blog`} className="font-sans text-sm text-frog-green hover:text-frog-terracotta transition-colors">
                {t.home.seeAll}
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentPosts.map((post) => (
                <ArticleCard key={post.slug} post={post} locale={loc} t={t} />
              ))}
            </div>
          </section>
        )}

        {/* Why section */}
        <section className="mb-14 bg-frog-cream-dark rounded-2xl p-8">
          <h2 className="section-title text-center">{t.home.whyTitle}</h2>
          <p className="section-subtitle text-center">{t.home.whySubtitle}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            {[
              { icon: "💡", title: t.home.tip1Title, desc: t.home.tip1Desc },
              { icon: "🥖", title: t.home.tip2Title, desc: t.home.tip2Desc },
              { icon: "📍", title: t.home.tip3Title, desc: t.home.tip3Desc },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-xl p-5 shadow-sm">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="font-display text-lg text-frog-green-dark mb-1">{item.title}</h3>
                <p className="font-sans text-sm text-frog-muted">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-14">
          <NewsletterForm locale={loc} />
        </section>
      </div>
    </>
  );
}
