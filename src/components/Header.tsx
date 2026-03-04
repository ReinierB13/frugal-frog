"use client";

import Link from "next/link";
import { useState } from "react";
import { Locale, locales, localeNames, localeFlags } from "@/i18n/locales";
import { getT } from "@/i18n/translations";
import { usePathname } from "next/navigation";

interface HeaderProps {
  locale: Locale;
}

export default function Header({ locale }: HeaderProps) {
  const t = getT(locale);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const pathname = usePathname();

  function localePath(targetLocale: Locale): string {
    const withoutLocale = pathname.replace(/^\/[a-z]{2}(\/|$)/, "/");
    return `/${targetLocale}${withoutLocale === "/" ? "" : withoutLocale}`;
  }

  const navLinks = [
    { href: `/${locale}/blog`, label: t.nav.articles },
    { href: `/${locale}/categories`, label: t.nav.categories },
    { href: `/${locale}/search`, label: t.nav.search },
    { href: `/${locale}/about`, label: t.nav.about },
  ];

  const taglines: Record<Locale, string> = {
    fr: "Bien manger, dépenser moins",
    en: "Eat well, spend less",
    de: "Gut essen, weniger ausgeben",
    es: "Comer bien, gastar menos",
    af: "Eet goed, spandeer minder",
  };

  return (
    <header className="bg-frog-green-dark text-white shadow-md sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href={`/${locale}`} className="flex items-center gap-2 group">
          <span className="text-3xl" aria-hidden="true">🐸</span>
          <div>
            <span className="font-display text-xl font-bold leading-none block text-frog-cream">
              The Frugal Frog
            </span>
            <span className="font-sans text-xs text-frog-green-light leading-none block">
              {taglines[locale]}
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-5">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-sans text-sm font-medium text-frog-cream hover:text-frog-terracotta transition-colors duration-150"
            >
              {link.label}
            </Link>
          ))}
          <Link href={`/${locale}/newsletter`} className="btn-primary text-xs py-2 px-4">
            {t.nav.newsletter}
          </Link>

          {/* Language switcher */}
          <div className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-1 font-sans text-sm text-frog-cream hover:text-frog-terracotta transition-colors"
              aria-label="Change language"
            >
              <span>{localeFlags[locale]}</span>
              <span>{locale.toUpperCase()}</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mt-px" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {langOpen && (
              <>
                <div className="fixed inset-0" onClick={() => setLangOpen(false)} />
                <div className="absolute right-0 top-full mt-2 bg-white rounded-lg shadow-lg border border-frog-cream-dark overflow-hidden min-w-[150px] z-50">
                  {locales.map((loc) => (
                    <Link
                      key={loc}
                      href={localePath(loc)}
                      onClick={() => setLangOpen(false)}
                      className={`flex items-center gap-2 px-4 py-2.5 font-sans text-sm hover:bg-frog-cream transition-colors
                        ${loc === locale ? "bg-frog-cream text-frog-green-dark font-semibold" : "text-frog-charcoal"}`}
                    >
                      <span>{localeFlags[loc]}</span>
                      <span>{localeNames[loc]}</span>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-frog-cream hover:text-frog-terracotta p-2"
          onClick={() => { setMenuOpen(!menuOpen); setLangOpen(false); }}
          aria-label="Menu"
        >
          {menuOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav className="md:hidden bg-frog-green border-t border-frog-green-light px-4 py-3 flex flex-col gap-3">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-sans text-sm font-medium text-frog-cream hover:text-frog-terracotta"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={`/${locale}/newsletter`}
            className="btn-primary text-xs py-2 px-4 self-start"
            onClick={() => setMenuOpen(false)}
          >
            {t.nav.newsletter}
          </Link>

          <div className="border-t border-frog-green-light pt-3">
            <p className="font-sans text-xs text-frog-green-light mb-2 uppercase tracking-wider">Language</p>
            <div className="flex flex-wrap gap-2">
              {locales.map((loc) => (
                <Link
                  key={loc}
                  href={localePath(loc)}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center gap-1 font-sans text-sm px-3 py-1.5 rounded-full border transition-colors
                    ${loc === locale
                      ? "bg-frog-cream text-frog-green-dark border-frog-cream font-medium"
                      : "text-frog-cream border-frog-green-light hover:border-frog-cream"}`}
                >
                  <span>{localeFlags[loc]}</span>
                  <span>{loc.toUpperCase()}</span>
                </Link>
              ))}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
