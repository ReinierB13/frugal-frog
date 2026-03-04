import NewsletterForm from "@/components/NewsletterForm";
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
  return { title: t.nav.newsletter };
}

export default async function NewsletterPage({ params }: Props) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  const loc = locale as Locale;

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <NewsletterForm locale={loc} />
    </div>
  );
}
