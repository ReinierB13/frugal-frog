import Link from "next/link";
import { PostMeta } from "@/lib/posts";
import { formatDate } from "@/lib/utils";
import { Locale } from "@/i18n/locales";
import { Translations } from "@/i18n/translations";

interface ArticleCardProps {
  post: PostMeta;
  locale: Locale;
  t: Translations;
  featured?: boolean;
}

export default function ArticleCard({ post, locale, t, featured = false }: ArticleCardProps) {
  const postUrl = `/${locale}/blog/${post.slug}`;

  if (featured) {
    return (
      <article className="card group flex flex-col md:flex-row">
        <div className="md:w-2/5 bg-frog-cream-dark flex items-center justify-center min-h-48 text-6xl">
          🐸
        </div>
        <div className="flex-1 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="tag">{post.category}</span>
              <span className="font-sans text-xs text-frog-muted">{post.readingTime}</span>
            </div>
            <h2 className="font-display text-2xl text-frog-green-dark mb-2 group-hover:text-frog-green transition-colors">
              <Link href={postUrl}>{post.title}</Link>
            </h2>
            <p className="font-sans text-sm text-frog-muted leading-relaxed mb-4">
              {post.description}
            </p>
          </div>
          <div className="flex items-center justify-between">
            <time className="font-sans text-xs text-frog-muted" dateTime={post.date}>
              {formatDate(post.date, locale)}
            </time>
            <Link href={postUrl} className="font-sans text-sm font-medium text-frog-green hover:text-frog-terracotta transition-colors">
              {t.blog.readMore}
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="card group">
      <div className="bg-frog-cream-dark h-40 flex items-center justify-center text-4xl">
        🐸
      </div>
      <div className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <span className="tag">{post.category}</span>
          <span className="font-sans text-xs text-frog-muted">{post.readingTime}</span>
        </div>
        <h3 className="font-display text-lg text-frog-green-dark mb-2 group-hover:text-frog-green transition-colors leading-snug">
          <Link href={postUrl}>{post.title}</Link>
        </h3>
        <p className="font-sans text-sm text-frog-muted leading-relaxed mb-4 line-clamp-2">
          {post.description}
        </p>
        <div className="flex items-center justify-between">
          <time className="font-sans text-xs text-frog-muted" dateTime={post.date}>
            {formatDate(post.date, locale)}
          </time>
          <Link href={postUrl} className="font-sans text-xs font-medium text-frog-green hover:text-frog-terracotta transition-colors">
            {t.blog.readFull}
          </Link>
        </div>
      </div>
    </article>
  );
}
