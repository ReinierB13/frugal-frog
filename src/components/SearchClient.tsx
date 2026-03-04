"use client";

import { useState, useEffect, useCallback } from "react";
import Fuse from "fuse.js";
import Link from "next/link";
import { PostMeta } from "@/lib/posts";
import { formatDate } from "@/lib/utils";
import { useSearchParams } from "next/navigation";
import { Locale } from "@/i18n/locales";
import { getT } from "@/i18n/translations";

interface SearchClientProps {
  posts: PostMeta[];
  locale: Locale;
}

export default function SearchClient({ posts, locale }: SearchClientProps) {
  const t = getT(locale);
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<PostMeta[]>([]);
  const [searched, setSearched] = useState(false);

  const fuse = new Fuse(posts, {
    keys: ["title", "description", "tags", "category"],
    threshold: 0.35,
    includeScore: true,
  });

  const doSearch = useCallback(
    (q: string) => {
      if (!q.trim()) { setResults([]); setSearched(false); return; }
      setResults(fuse.search(q).map((r) => r.item));
      setSearched(true);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [posts]
  );

  useEffect(() => { if (initialQuery) doSearch(initialQuery); }, [initialQuery, doSearch]);

  function handleSubmit(e: React.FormEvent) { e.preventDefault(); doSearch(query); }

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex gap-2 mb-8">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.search.placeholder}
          className="flex-1 border border-frog-cream-dark rounded-lg px-4 py-2.5 font-sans text-sm
                     bg-white text-frog-charcoal placeholder:text-frog-muted
                     focus:outline-none focus:ring-2 focus:ring-frog-green focus:border-transparent"
        />
        <button type="submit" className="btn-primary">{t.search.searchBtn}</button>
      </form>

      {searched && (
        <p className="font-sans text-sm text-frog-muted mb-5">
          {results.length > 0
            ? t.search.results(results.length, query)
            : t.search.noResults(query)}
        </p>
      )}

      {results.length > 0 && (
        <ul className="divide-y divide-frog-cream-dark">
          {results.map((post) => (
            <li key={post.slug} className="py-5">
              <div className="flex items-center gap-2 mb-1">
                <span className="tag">{post.category}</span>
                <span className="font-sans text-xs text-frog-muted">{post.readingTime}</span>
              </div>
              <h2 className="font-display text-xl text-frog-green-dark mb-1 hover:text-frog-green transition-colors">
                <Link href={`/${locale}/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p className="font-sans text-sm text-frog-muted mb-2">{post.description}</p>
              <time className="font-sans text-xs text-frog-muted">{formatDate(post.date, locale)}</time>
            </li>
          ))}
        </ul>
      )}

      {searched && results.length === 0 && (
        <div className="text-center py-12 text-frog-muted">
          <div className="text-4xl mb-3">🐸</div>
          <p className="font-sans text-sm">{t.search.noResults(query)}</p>
        </div>
      )}
    </div>
  );
}
