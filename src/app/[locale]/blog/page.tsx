import { getAllPosts, getAllCategories } from "@/lib/posts";
import ArticleCard from "@/components/ArticleCard";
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
  return { title: t.blog.title };
}

export default async function BlogPage({ params }: Props) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  const loc = locale as Locale;
  const t = getT(loc);
  const posts = getAllPosts(loc);
  const categories = getAllCategories(loc);

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="section-title">{t.blog.title}</h1>
        <p className="section-subtitle">{t.blog.subtitle(posts.length)}</p>
        {categories.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {categories.map((cat) => (
              <Link
                key={cat}
                href={`/${loc}/categories/${cat.toLowerCase().replace(/\s+/g, "-")}`}
                className="tag hover:bg-frog-green hover:text-white transition-colors"
              >
                {cat}
              </Link>
            ))}
          </div>
        )}
      </div>

      {posts.length === 0 ? (
        <div className="text-center py-20 text-frog-muted font-sans">
          <div className="text-5xl mb-4">🐸</div>
          <p>{t.blog.empty}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <ArticleCard key={post.slug} post={post} locale={loc} t={t} />
          ))}
        </div>
      )}
    </div>
  );
}
