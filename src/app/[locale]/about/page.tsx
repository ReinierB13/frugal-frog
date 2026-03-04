import type { Metadata } from "next";
import Link from "next/link";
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

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = getT(locale as Locale);
  return { title: t.about.title };
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  const loc = locale as Locale;
  const t = getT(loc);

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="section-title">{t.about.title}</h1>
      <div className="prose prose-rustic max-w-none prose-headings:font-display prose-a:text-frog-green mb-12">
        <div className="text-6xl text-center mb-6">🐸</div>
        <p className="font-sans text-lg text-frog-muted">
          The Frugal Frog was born from a simple conviction:{" "}
          <strong>eating well in France is not a question of budget, but of method.</strong>
        </p>
        <p>
          We share practical tips, budget recipes, and DIY guides — everything needed to eat
          varied, healthy, and delicious food without breaking the bank.
        </p>
        <p>
          Every article is tested and rooted in the reality of French daily life: local markets,
          supermarkets, seasons, and French food culture.
        </p>
      </div>
      <div className="flex flex-wrap gap-3 mb-12">
        <Link href={`/${loc}/blog`} className="btn-primary">{t.blog.backToBlog}</Link>
        <Link href={`/${loc}/categories`} className="btn-secondary">{t.categories.title}</Link>
      </div>
      <NewsletterForm locale={loc} />
    </div>
  );
}
