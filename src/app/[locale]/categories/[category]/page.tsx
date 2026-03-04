import { getAllPosts } from "@/lib/posts";
import ArticleCard from "@/components/ArticleCard";
import Link from "next/link";
import { notFound } from "next/navigation";
import { locales, type Locale } from "@/i18n/locales";
import { getT } from "@/i18n/translations";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ locale: string; category: string }>;
}

export async function generateStaticParams() {
  const results: { locale: string; category: string }[] = [];
  for (const locale of locales) {
    const posts = getAllPosts(locale);
    const cats = new Set(posts.map((p) => p.category.toLowerCase().replace(/\s+/g, "-")));
    cats.forEach((category) => results.push({ locale, category }));
  }
  return results;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  return { title: category.replace(/-/g, " ") };
}

export default async function CategoryPage({ params }: Props) {
  const { locale, category } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  const loc = locale as Locale;
  const t = getT(loc);
  const allPosts = getAllPosts(loc);
  const posts = allPosts.filter(
    (p) => p.category.toLowerCase().replace(/\s+/g, "-") === category
  );
  if (posts.length === 0) notFound();
  const label = posts[0].category;

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <nav className="font-sans text-sm text-frog-muted mb-6 flex items-center gap-2">
        <Link href={`/${loc}`} className="hover:text-frog-green">{t.breadcrumb.home}</Link>
        <span>›</span>
        <Link href={`/${loc}/categories`} className="hover:text-frog-green">{t.breadcrumb.categories}</Link>
        <span>›</span>
        <span className="text-frog-charcoal">{label}</span>
      </nav>
      <h1 className="section-title">{label}</h1>
      <p className="section-subtitle">
        {posts.length} {posts.length !== 1 ? t.categories.articles : t.categories.article}
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <ArticleCard key={post.slug} post={post} locale={loc} t={t} />
        ))}
      </div>
    </div>
  );
}
