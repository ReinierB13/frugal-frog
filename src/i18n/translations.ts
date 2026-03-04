import { Locale } from "./locales";

export interface Translations {
  nav: {
    articles: string;
    categories: string;
    search: string;
    about: string;
    newsletter: string;
  };
  home: {
    heroTitle: string;
    heroTitleAccent: string;
    heroSubtitle: string;
    readArticles: string;
    searchBtn: string;
    featuredTitle: string;
    recentTitle: string;
    seeAll: string;
    whyTitle: string;
    whySubtitle: string;
    tip1Title: string;
    tip1Desc: string;
    tip2Title: string;
    tip2Desc: string;
    tip3Title: string;
    tip3Desc: string;
    categoryLabels: Record<string, string>;
  };
  blog: {
    title: string;
    subtitle: (count: number) => string;
    empty: string;
    readMore: string;
    readFull: string;
    backToHome: string;
    backToBlog: string;
    noPostsInLocale: string;
  };
  categories: {
    title: string;
    subtitle: string;
    article: string;
    articles: string;
  };
  search: {
    title: string;
    subtitle: string;
    placeholder: string;
    searchBtn: string;
    results: (count: number, query: string) => string;
    noResults: (query: string) => string;
    loading: string;
  };
  newsletter: {
    title: string;
    subtitle: string;
    placeholder: string;
    subscribeBtn: string;
    subscribing: string;
    successMsg: string;
    errorMsg: string;
    noSpam: string;
    footerCta: string;
  };
  about: {
    title: string;
  };
  footer: {
    tagline: string;
    explore: string;
    allArticles: string;
    madeWith: string;
  };
  notFound: {
    title: string;
    desc: string;
    home: string;
    articles: string;
  };
  comments: {
    title: string;
    setupRequired: string;
    setupDesc: string;
  };
  breadcrumb: {
    home: string;
    articles: string;
    categories: string;
  };
}

const fr: Translations = {
  nav: {
    articles: "Articles",
    categories: "Catégories",
    search: "Recherche",
    about: "À propos",
    newsletter: "Newsletter",
  },
  home: {
    heroTitle: "Bien manger en France,",
    heroTitleAccent: "sans se ruiner",
    heroSubtitle:
      "Des recettes économiques, des astuces marché, des guides pour faire soi-même — tout pour manger bien avec un petit budget.",
    readArticles: "Lire les articles",
    searchBtn: "Rechercher",
    featuredTitle: "À la une",
    recentTitle: "Articles récents",
    seeAll: "Voir tout →",
    whyTitle: "Pourquoi The Frugal Frog ?",
    whySubtitle: "Parce que bien manger en France n'est pas réservé aux gros budgets.",
    tip1Title: "Astuces pratiques",
    tip1Desc: "Des conseils testés en cuisine française réelle, pas des théories.",
    tip2Title: "Recettes simples",
    tip2Desc: "Du pain maison à la confiture — faire soi-même, c'est facile et bon marché.",
    tip3Title: "Ancré en France",
    tip3Desc: "Prix, marchés, grandes surfaces — tout est adapté au contexte français.",
    categoryLabels: {
      courses: "Courses malines",
      recettes: "Recettes économiques",
      diy: "Faire soi-même",
      "zero-dechet": "Zéro déchet",
      marches: "Saisons & marchés",
      budget: "Budget alimentaire",
    },
  },
  blog: {
    title: "Tous les articles",
    subtitle: (count) => `${count} article${count !== 1 ? "s" : ""} pour manger mieux avec moins.`,
    empty: "Les articles arrivent bientôt !",
    readMore: "Lire l'article →",
    readFull: "Lire →",
    backToHome: "Accueil",
    backToBlog: "Articles",
    noPostsInLocale: "Cet article n'est pas encore disponible dans cette langue.",
  },
  categories: {
    title: "Catégories",
    subtitle: "Trouvez les articles qui vous intéressent.",
    article: "article",
    articles: "articles",
  },
  search: {
    title: "Recherche",
    subtitle: "Trouvez rapidement l'article qu'il vous faut.",
    placeholder: "Ex: pain maison, marché, légumes de saison…",
    searchBtn: "Chercher",
    results: (count, query) =>
      `${count} résultat${count > 1 ? "s" : ""} pour « ${query} »`,
    noResults: (query) => `Aucun résultat pour « ${query} »`,
    loading: "Chargement…",
  },
  newsletter: {
    title: "La newsletter du Frugal Frog",
    subtitle:
      "Chaque semaine, une astuce, une recette ou un bon plan pour votre budget alimentation — directement dans votre boîte mail.",
    placeholder: "votre@email.fr",
    subscribeBtn: "S'inscrire",
    subscribing: "Envoi…",
    successMsg: "Merci ! Vérifiez votre boîte mail pour confirmer.",
    errorMsg: "Une erreur est survenue. Réessayez dans un moment.",
    noSpam: "Pas de spam. Désinscription en un clic.",
    footerCta: "S'inscrire gratuitement",
  },
  about: { title: "À propos du Frugal Frog" },
  footer: {
    tagline:
      "Des astuces simples pour bien manger sans vider son portefeuille — recettes, courses, et faire soi-même.",
    explore: "Explorer",
    allArticles: "Tous les articles",
    madeWith: "Fait avec 🐸 en France",
  },
  notFound: {
    title: "Page introuvable",
    desc: "Cette grenouille a sauté ailleurs... La page que vous cherchez n'existe pas.",
    home: "Retour à l'accueil",
    articles: "Voir les articles",
  },
  comments: {
    title: "Commentaires",
    setupRequired: "⚙️ Configuration requise",
    setupDesc: "Pour activer les commentaires, rendez-vous sur giscus.app.",
  },
  breadcrumb: { home: "Accueil", articles: "Articles", categories: "Catégories" },
};

const en: Translations = {
  nav: {
    articles: "Articles",
    categories: "Categories",
    search: "Search",
    about: "About",
    newsletter: "Newsletter",
  },
  home: {
    heroTitle: "Eating well in France,",
    heroTitleAccent: "without breaking the bank",
    heroSubtitle:
      "Budget recipes, market tips, and DIY guides — everything you need to eat well on a small budget.",
    readArticles: "Read articles",
    searchBtn: "Search",
    featuredTitle: "Featured",
    recentTitle: "Recent articles",
    seeAll: "See all →",
    whyTitle: "Why The Frugal Frog?",
    whySubtitle: "Because eating well in France isn't reserved for big budgets.",
    tip1Title: "Practical tips",
    tip1Desc: "Tested advice from real French kitchens, not theory.",
    tip2Title: "Simple recipes",
    tip2Desc: "From homemade bread to jam — DIY is easy and cheap.",
    tip3Title: "France-focused",
    tip3Desc: "Prices, markets, supermarkets — everything is adapted to the French context.",
    categoryLabels: {
      courses: "Smart shopping",
      recettes: "Budget recipes",
      diy: "DIY / Make your own",
      "zero-dechet": "Zero waste",
      marches: "Seasons & markets",
      budget: "Food budget",
    },
  },
  blog: {
    title: "All articles",
    subtitle: (count) => `${count} article${count !== 1 ? "s" : ""} to eat better for less.`,
    empty: "Articles coming soon!",
    readMore: "Read article →",
    readFull: "Read →",
    backToHome: "Home",
    backToBlog: "Articles",
    noPostsInLocale: "This article is not yet available in English.",
  },
  categories: {
    title: "Categories",
    subtitle: "Find articles that interest you.",
    article: "article",
    articles: "articles",
  },
  search: {
    title: "Search",
    subtitle: "Quickly find the article you need.",
    placeholder: "e.g. homemade bread, market, seasonal vegetables…",
    searchBtn: "Search",
    results: (count, query) => `${count} result${count > 1 ? "s" : ""} for "${query}"`,
    noResults: (query) => `No results for "${query}"`,
    loading: "Loading…",
  },
  newsletter: {
    title: "The Frugal Frog Newsletter",
    subtitle:
      "Every week, a tip, a recipe, or a money-saving idea for your food budget — straight to your inbox.",
    placeholder: "your@email.com",
    subscribeBtn: "Subscribe",
    subscribing: "Sending…",
    successMsg: "Thank you! Check your inbox to confirm.",
    errorMsg: "Something went wrong. Please try again.",
    noSpam: "No spam. Unsubscribe with one click.",
    footerCta: "Subscribe for free",
  },
  about: { title: "About The Frugal Frog" },
  footer: {
    tagline:
      "Simple tips for eating well without emptying your wallet — recipes, shopping, and DIY.",
    explore: "Explore",
    allArticles: "All articles",
    madeWith: "Made with 🐸 in France",
  },
  notFound: {
    title: "Page not found",
    desc: "This frog has jumped elsewhere… The page you're looking for doesn't exist.",
    home: "Back to home",
    articles: "See articles",
  },
  comments: {
    title: "Comments",
    setupRequired: "⚙️ Setup required",
    setupDesc: "To enable comments, visit giscus.app and enter your repo details.",
  },
  breadcrumb: { home: "Home", articles: "Articles", categories: "Categories" },
};

const de: Translations = {
  nav: {
    articles: "Artikel",
    categories: "Kategorien",
    search: "Suche",
    about: "Über uns",
    newsletter: "Newsletter",
  },
  home: {
    heroTitle: "Gut essen in Frankreich,",
    heroTitleAccent: "ohne den Geldbeutel zu leeren",
    heroSubtitle:
      "Günstige Rezepte, Markttipps und DIY-Anleitungen — alles für gutes Essen mit kleinem Budget.",
    readArticles: "Artikel lesen",
    searchBtn: "Suchen",
    featuredTitle: "Empfohlen",
    recentTitle: "Neueste Artikel",
    seeAll: "Alle anzeigen →",
    whyTitle: "Warum The Frugal Frog?",
    whySubtitle: "Weil gutes Essen in Frankreich kein großes Budget braucht.",
    tip1Title: "Praktische Tipps",
    tip1Desc: "Erprobte Ratschläge aus echten französischen Küchen.",
    tip2Title: "Einfache Rezepte",
    tip2Desc: "Von selbstgebackenem Brot bis Marmelade — einfach und günstig.",
    tip3Title: "Frankreich-fokussiert",
    tip3Desc: "Preise, Märkte, Supermärkte — alles auf den französischen Kontext zugeschnitten.",
    categoryLabels: {
      courses: "Clever einkaufen",
      recettes: "Günstige Rezepte",
      diy: "Selbermachen",
      "zero-dechet": "Zero Waste",
      marches: "Saison & Märkte",
      budget: "Lebensmittelbudget",
    },
  },
  blog: {
    title: "Alle Artikel",
    subtitle: (count) => `${count} Artikel für besseres Essen mit weniger Geld.`,
    empty: "Artikel kommen bald!",
    readMore: "Artikel lesen →",
    readFull: "Lesen →",
    backToHome: "Startseite",
    backToBlog: "Artikel",
    noPostsInLocale: "Dieser Artikel ist noch nicht auf Deutsch verfügbar.",
  },
  categories: {
    title: "Kategorien",
    subtitle: "Finden Sie interessante Artikel.",
    article: "Artikel",
    articles: "Artikel",
  },
  search: {
    title: "Suche",
    subtitle: "Finden Sie schnell den gewünschten Artikel.",
    placeholder: "z.B. Brot backen, Markt, Saisongemüse…",
    searchBtn: "Suchen",
    results: (count, query) => `${count} Ergebnis${count > 1 ? "se" : ""} für „${query}"`,
    noResults: (query) => `Keine Ergebnisse für „${query}"`,
    loading: "Wird geladen…",
  },
  newsletter: {
    title: "Der Frugal Frog Newsletter",
    subtitle:
      "Jede Woche ein Tipp, ein Rezept oder eine Sparidee für Ihr Lebensmittelbudget — direkt in Ihr Postfach.",
    placeholder: "ihre@email.de",
    subscribeBtn: "Abonnieren",
    subscribing: "Wird gesendet…",
    successMsg: "Danke! Prüfen Sie Ihr Postfach zur Bestätigung.",
    errorMsg: "Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut.",
    noSpam: "Kein Spam. Abmeldung mit einem Klick.",
    footerCta: "Kostenlos abonnieren",
  },
  about: { title: "Über The Frugal Frog" },
  footer: {
    tagline:
      "Einfache Tipps für gutes Essen ohne leere Taschen — Rezepte, Einkaufen und Selbermachen.",
    explore: "Entdecken",
    allArticles: "Alle Artikel",
    madeWith: "Gemacht mit 🐸 in Frankreich",
  },
  notFound: {
    title: "Seite nicht gefunden",
    desc: "Dieser Frosch ist woanders hingesprungen… Die gesuchte Seite existiert nicht.",
    home: "Zurück zur Startseite",
    articles: "Artikel ansehen",
  },
  comments: {
    title: "Kommentare",
    setupRequired: "⚙️ Einrichtung erforderlich",
    setupDesc: "Um Kommentare zu aktivieren, besuchen Sie giscus.app.",
  },
  breadcrumb: { home: "Startseite", articles: "Artikel", categories: "Kategorien" },
};

const es: Translations = {
  nav: {
    articles: "Artículos",
    categories: "Categorías",
    search: "Buscar",
    about: "Acerca de",
    newsletter: "Boletín",
  },
  home: {
    heroTitle: "Comer bien en Francia,",
    heroTitleAccent: "sin arruinarse",
    heroSubtitle:
      "Recetas económicas, consejos de mercado y guías para hacer en casa — todo para comer bien con poco presupuesto.",
    readArticles: "Leer artículos",
    searchBtn: "Buscar",
    featuredTitle: "Destacado",
    recentTitle: "Artículos recientes",
    seeAll: "Ver todo →",
    whyTitle: "¿Por qué The Frugal Frog?",
    whySubtitle: "Porque comer bien en Francia no es solo para grandes presupuestos.",
    tip1Title: "Consejos prácticos",
    tip1Desc: "Consejos probados en cocinas francesas reales, no teorías.",
    tip2Title: "Recetas sencillas",
    tip2Desc: "Del pan casero a la mermelada — hacerlo uno mismo es fácil y barato.",
    tip3Title: "Centrado en Francia",
    tip3Desc: "Precios, mercados, supermercados — todo adaptado al contexto francés.",
    categoryLabels: {
      courses: "Compras inteligentes",
      recettes: "Recetas económicas",
      diy: "Hazlo tú mismo",
      "zero-dechet": "Cero residuos",
      marches: "Temporada y mercados",
      budget: "Presupuesto alimentario",
    },
  },
  blog: {
    title: "Todos los artículos",
    subtitle: (count) => `${count} artículo${count !== 1 ? "s" : ""} para comer mejor con menos.`,
    empty: "¡Los artículos llegan pronto!",
    readMore: "Leer artículo →",
    readFull: "Leer →",
    backToHome: "Inicio",
    backToBlog: "Artículos",
    noPostsInLocale: "Este artículo aún no está disponible en español.",
  },
  categories: {
    title: "Categorías",
    subtitle: "Encuentra los artículos que te interesan.",
    article: "artículo",
    articles: "artículos",
  },
  search: {
    title: "Buscar",
    subtitle: "Encuentra rápidamente el artículo que necesitas.",
    placeholder: "ej: pan casero, mercado, verduras de temporada…",
    searchBtn: "Buscar",
    results: (count, query) => `${count} resultado${count > 1 ? "s" : ""} para "${query}"`,
    noResults: (query) => `Sin resultados para "${query}"`,
    loading: "Cargando…",
  },
  newsletter: {
    title: "El boletín de Frugal Frog",
    subtitle:
      "Cada semana, un consejo, una receta o una idea de ahorro para tu presupuesto alimentario — directo a tu correo.",
    placeholder: "tu@email.es",
    subscribeBtn: "Suscribirse",
    subscribing: "Enviando…",
    successMsg: "¡Gracias! Revisa tu correo para confirmar.",
    errorMsg: "Algo salió mal. Por favor, inténtalo de nuevo.",
    noSpam: "Sin spam. Cancela con un clic.",
    footerCta: "Suscribirse gratis",
  },
  about: { title: "Acerca de The Frugal Frog" },
  footer: {
    tagline:
      "Consejos simples para comer bien sin vaciar la billetera — recetas, compras y hazlo tú mismo.",
    explore: "Explorar",
    allArticles: "Todos los artículos",
    madeWith: "Hecho con 🐸 en Francia",
  },
  notFound: {
    title: "Página no encontrada",
    desc: "Esta rana ha saltado a otro lugar… La página que buscas no existe.",
    home: "Volver al inicio",
    articles: "Ver artículos",
  },
  comments: {
    title: "Comentarios",
    setupRequired: "⚙️ Configuración requerida",
    setupDesc: "Para activar los comentarios, visita giscus.app.",
  },
  breadcrumb: { home: "Inicio", articles: "Artículos", categories: "Categorías" },
};

const af: Translations = {
  nav: {
    articles: "Artikels",
    categories: "Kategorieë",
    search: "Soek",
    about: "Oor ons",
    newsletter: "Nuusbrief",
  },
  home: {
    heroTitle: "Eet goed in Frankryk,",
    heroTitleAccent: "sonder om bankrot te gaan",
    heroSubtitle:
      "Spaarsamige resepte, markwenke en tuisgemaakte gidse — alles om goed te eet met 'n klein begroting.",
    readArticles: "Lees artikels",
    searchBtn: "Soek",
    featuredTitle: "Uitgesoek",
    recentTitle: "Onlangse artikels",
    seeAll: "Sien alles →",
    whyTitle: "Hoekom The Frugal Frog?",
    whySubtitle: "Omdat goed eet in Frankryk nie net vir groot begrotings is nie.",
    tip1Title: "Praktiese wenke",
    tip1Desc: "Beproefde raad uit werklike Franse kombuise.",
    tip2Title: "Eenvoudige resepte",
    tip2Desc: "Van tuisgebakte brood tot konfyt — self maak is maklik en goedkoop.",
    tip3Title: "Frankryk-gefokus",
    tip3Desc: "Pryse, markte, supermarkte — alles aangepas vir die Franse konteks.",
    categoryLabels: {
      courses: "Slim inkopies",
      recettes: "Spaarsamige resepte",
      diy: "Maak dit self",
      "zero-dechet": "Nul vermorsing",
      marches: "Seisoene & markte",
      budget: "Voedsel begroting",
    },
  },
  blog: {
    title: "Alle artikels",
    subtitle: (count) => `${count} artikel${count !== 1 ? "s" : ""} om beter te eet vir minder.`,
    empty: "Artikels kom binnekort!",
    readMore: "Lees artikel →",
    readFull: "Lees →",
    backToHome: "Tuis",
    backToBlog: "Artikels",
    noPostsInLocale: "Hierdie artikel is nog nie in Afrikaans beskikbaar nie.",
  },
  categories: {
    title: "Kategorieë",
    subtitle: "Vind artikels wat jou interesseer.",
    article: "artikel",
    articles: "artikels",
  },
  search: {
    title: "Soek",
    subtitle: "Vind vinnig die artikel wat jy nodig het.",
    placeholder: "bv. tuisgebakte brood, mark, seisoenale groente…",
    searchBtn: "Soek",
    results: (count, query) => `${count} resultaat${count > 1 ? "e" : ""} vir "${query}"`,
    noResults: (query) => `Geen resultate vir "${query}" nie`,
    loading: "Laai tans…",
  },
  newsletter: {
    title: "Die Frugal Frog Nuusbrief",
    subtitle:
      "Elke week 'n wenk, 'n resep of 'n spaartip vir jou voedsel begroting — direk in jou inkassie.",
    placeholder: "jou@epos.co.za",
    subscribeBtn: "Inteken",
    subscribing: "Stuur tans…",
    successMsg: "Dankie! Kyk jou inkassie om te bevestig.",
    errorMsg: "Iets het fout gegaan. Probeer asseblief weer.",
    noSpam: "Geen strooipos. Teken uit met een klik.",
    footerCta: "Teken gratis in",
  },
  about: { title: "Oor The Frugal Frog" },
  footer: {
    tagline:
      "Eenvoudige wenke om goed te eet sonder om jou beursie leeg te maak — resepte, inkopies en self maak.",
    explore: "Verken",
    allArticles: "Alle artikels",
    madeWith: "Gemaak met 🐸 in Frankryk",
  },
  notFound: {
    title: "Bladsy nie gevind nie",
    desc: "Hierdie padda het elders gespring… Die bladsy wat jy soek bestaan nie.",
    home: "Terug na tuis",
    articles: "Sien artikels",
  },
  comments: {
    title: "Kommentaar",
    setupRequired: "⚙️ Opstelling benodig",
    setupDesc: "Om kommentaar te aktiveer, besoek giscus.app.",
  },
  breadcrumb: { home: "Tuis", articles: "Artikels", categories: "Kategorieë" },
};

export const translations: Record<Locale, Translations> = { fr, en, de, es, af };

export function getT(locale: Locale): Translations {
  return translations[locale] ?? translations.fr;
}
