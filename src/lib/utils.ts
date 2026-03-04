import { format, parseISO, type Locale as DateFnsLocale } from "date-fns";
import { fr, enGB, de, es, af } from "date-fns/locale";
import { Locale } from "@/i18n/locales";

const dateFnsLocales: Record<Locale, DateFnsLocale> = {
  fr,
  en: enGB,
  de,
  es,
  af,
};

export function formatDate(dateString: string, locale: Locale = "fr"): string {
  try {
    return format(parseISO(dateString), "d MMMM yyyy", {
      locale: dateFnsLocales[locale],
    });
  } catch {
    return dateString;
  }
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}
