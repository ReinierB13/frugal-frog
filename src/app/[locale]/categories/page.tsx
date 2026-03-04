import { getAllPosts } from "@/lib/posts";
import Link from "next/link";
import { locales, type Locale } from "@/i18n/locales";
import { getT } from "@/i18n/translations";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = getT(locale as Locale);
  return { title: t.categories.title };
}

export default async function CategoriesPage({ params }: Props) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  const loc = locale as Locale;
  const t = getT(loc);
  const posts = getAllPosts(loc);

  const categoryMap: Record<string, number> = {};
  for (const post of posts) {
    categoryMap[post.category] = (categoryMap[post.category] ?? 0) + 1;
  }
  const categories = Object.entries(categoryMap).sort((a, b) => b[1] - a[1]);

  const categoryIcons: Record<string, string> = {
    courses: "🛒", recettes: "🍲", diy: "🏺",
    "zero-dechet": "♻️", marches: "🌿", budget: "🏦",
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="section-title">{t.categories.title}</h1>
      <p className="section-subtitle">{t.categories.subtitle}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map(([cat, count]) => {
          const slug = cat.toLowerCase().replace(/\s+/g, "-");
          return (
            <Link key={cat} href={`/${loc}/categories/${slug}`} className="card p-6 flex items-center gap-4 group">
              <span className="text-3xl">{categoryIcons[slug] ?? "📄"}</span>
              <div>
                <h2 className="font-display text-lg text-frog-green-dark group-hover:text-frog-green transition-colors">{cat}</h2>
                <p className="font-sans text-sm text-frog-muted">
                  {count} {count !== 1 ? t.categories.articles : t.categories.article}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
