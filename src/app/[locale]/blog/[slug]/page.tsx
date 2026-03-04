import { getPostBySlug, getAllSlugs } from "@/lib/posts";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { formatDate } from "@/lib/utils";
import Comments from "@/components/Comments";
import Link from "next/link";
import { locales, type Locale } from "@/i18n/locales";
import { getT } from "@/i18n/translations";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllSlugs();
  return locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPostBySlug(slug, locale as Locale);
  if (!post) return {};
  return { title: post.title, description: post.description };
}

export default async function PostPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  const loc = locale as Locale;
  const t = getT(loc);
  const post = getPostBySlug(slug, loc);
  if (!post) notFound();

  const isFallback = post.locale !== loc;

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      {/* Breadcrumb */}
      <nav className="font-sans text-sm text-frog-muted mb-6 flex items-center gap-2 flex-wrap">
        <Link href={`/${loc}`} className="hover:text-frog-green transition-colors">{t.breadcrumb.home}</Link>
        <span>›</span>
        <Link href={`/${loc}/blog`} className="hover:text-frog-green transition-colors">{t.breadcrumb.articles}</Link>
        <span>›</span>
        <span className="text-frog-charcoal truncate">{post.title}</span>
      </nav>

      {/* Fallback notice */}
      {isFallback && (
        <div className="bg-frog-cream-dark border border-frog-cream-dark rounded-lg px-4 py-3 mb-6 font-sans text-sm text-frog-brown">
          ⚠️ {t.blog.noPostsInLocale}
        </div>
      )}

      {/* Header */}
      <header className="mb-10">
        <div className="flex items-center gap-3 mb-4">
          <span className="tag">{post.category}</span>
          <span className="font-sans text-xs text-frog-muted">{post.readingTime}</span>
        </div>
        <h1 className="font-display text-3xl md:text-4xl text-frog-green-dark mb-3 leading-tight">
          {post.title}
        </h1>
        <p className="font-sans text-lg text-frog-muted mb-4">{post.description}</p>
        <div className="flex items-center gap-4 text-frog-muted font-sans text-sm border-t border-frog-cream-dark pt-4 flex-wrap">
          <time dateTime={post.date}>{formatDate(post.date, loc)}</time>
          {post.tags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {post.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/${loc}/search?q=${encodeURIComponent(tag)}`}
                  className="text-frog-green hover:text-frog-terracotta transition-colors text-xs"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          )}
        </div>
      </header>

      {/* Content */}
      <article className="prose prose-rustic max-w-none prose-headings:font-display prose-a:text-frog-green prose-a:no-underline hover:prose-a:text-frog-terracotta prose-blockquote:border-frog-terracotta prose-blockquote:text-frog-brown mb-12">
        <MDXRemote source={post.content} />
      </article>

      {/* Tags */}
      {post.tags.length > 0 && (
        <div className="border-t border-frog-cream-dark pt-6 mb-10 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <Link
              key={tag}
              href={`/${loc}/search?q=${encodeURIComponent(tag)}`}
              className="tag hover:bg-frog-green hover:text-white transition-colors"
            >
              #{tag}
            </Link>
          ))}
        </div>
      )}

      <Comments locale={loc} />
    </div>
  );
}
