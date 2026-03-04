import Link from "next/link";
import { Locale } from "@/i18n/locales";
import { Translations } from "@/i18n/translations";

interface FooterProps {
  locale: Locale;
  t: Translations;
}

export default function Footer({ locale, t }: FooterProps) {
  const year = new Date().getFullYear();

  const links = [
    { href: `/${locale}/blog`, label: t.footer.allArticles },
    { href: `/${locale}/categories`, label: t.nav.categories },
    { href: `/${locale}/search`, label: t.nav.search },
    { href: `/${locale}/about`, label: t.nav.about },
  ];

  return (
    <footer className="bg-frog-green-dark text-frog-cream mt-16">
      <div className="max-w-5xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">🐸</span>
            <span className="font-display text-lg font-bold">The Frugal Frog</span>
          </div>
          <p className="font-sans text-sm text-frog-green-light leading-relaxed">
            {t.footer.tagline}
          </p>
        </div>

        <div>
          <h3 className="font-sans font-semibold text-sm uppercase tracking-wider text-frog-terracotta mb-3">
            {t.footer.explore}
          </h3>
          <ul className="space-y-2 font-sans text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-frog-cream hover:text-frog-terracotta transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-sans font-semibold text-sm uppercase tracking-wider text-frog-terracotta mb-3">
            {t.nav.newsletter}
          </h3>
          <p className="font-sans text-sm text-frog-green-light mb-3">
            {t.newsletter.subtitle.split("—")[0].trim()}
          </p>
          <Link href={`/${locale}/newsletter`} className="btn-primary text-xs">
            {t.newsletter.footerCta}
          </Link>
        </div>
      </div>

      <div className="border-t border-frog-green px-4 py-4">
        <p className="text-center font-sans text-xs text-frog-green-light">
          © {year} The Frugal Frog · {t.footer.madeWith}
        </p>
      </div>
    </footer>
  );
}
