import { getAllPosts } from "@/lib/posts";
import SearchClient from "@/components/SearchClient";
import { locales, type Locale } from "@/i18n/locales";
import { getT } from "@/i18n/translations";
import { notFound } from "next/navigation";
import { Suspense } from "react";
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
  return { title: t.search.title };
}

export default async function SearchPage({ params }: Props) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  const loc = locale as Locale;
  const t = getT(loc);
  const posts = getAllPosts(loc);

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="section-title">{t.search.title}</h1>
      <p className="section-subtitle mb-6">{t.search.subtitle}</p>
      <Suspense fallback={<div className="font-sans text-frog-muted text-sm">{t.search.loading}</div>}>
        <SearchClient posts={posts} locale={loc} />
      </Suspense>
    </div>
  );
}
