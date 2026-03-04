import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";
import { Locale, defaultLocale } from "@/i18n/locales";

const POSTS_DIR = path.join(process.cwd(), "src/content/posts");

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  tags: string[];
  image?: string;
  readingTime: string;
  featured?: boolean;
  locale: Locale;
}

export interface Post extends PostMeta {
  content: string;
}

function parseFile(filePath: string, slug: string, locale: Locale): PostMeta {
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  const stats = readingTime(content);
  return {
    slug,
    title: data.title ?? "",
    description: data.description ?? "",
    date: data.date ?? "",
    category: data.category ?? "General",
    tags: data.tags ?? [],
    image: data.image,
    readingTime: stats.text,
    featured: data.featured ?? false,
    locale,
  };
}

function getAllSlugsSet(): Set<string> {
  if (!fs.existsSync(POSTS_DIR)) return new Set();
  const slugSet = new Set<string>();
  fs.readdirSync(POSTS_DIR).forEach((f) => {
    const m = f.match(/^(.+)\.[a-z]{2}\.mdx$/);
    if (m) slugSet.add(m[1]);
  });
  return slugSet;
}

export function getAllPosts(locale: Locale = defaultLocale): PostMeta[] {
  const slugSet = getAllSlugsSet();
  const posts: PostMeta[] = [];

  slugSet.forEach((slug) => {
    const localePath = path.join(POSTS_DIR, `${slug}.${locale}.mdx`);
    const fallbackPath = path.join(POSTS_DIR, `${slug}.${defaultLocale}.mdx`);

    if (fs.existsSync(localePath)) {
      posts.push(parseFile(localePath, slug, locale));
    } else if (fs.existsSync(fallbackPath)) {
      posts.push(parseFile(fallbackPath, slug, defaultLocale));
    }
  });

  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getPostBySlug(slug: string, locale: Locale = defaultLocale): Post | null {
  const localePath = path.join(POSTS_DIR, `${slug}.${locale}.mdx`);
  const fallbackPath = path.join(POSTS_DIR, `${slug}.${defaultLocale}.mdx`);

  let filePath: string;
  let resolvedLocale: Locale;

  if (fs.existsSync(localePath)) {
    filePath = localePath;
    resolvedLocale = locale;
  } else if (fs.existsSync(fallbackPath)) {
    filePath = fallbackPath;
    resolvedLocale = defaultLocale;
  } else {
    return null;
  }

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  const stats = readingTime(content);

  return {
    slug,
    title: data.title ?? "",
    description: data.description ?? "",
    date: data.date ?? "",
    category: data.category ?? "General",
    tags: data.tags ?? [],
    image: data.image,
    readingTime: stats.text,
    featured: data.featured ?? false,
    locale: resolvedLocale,
    content,
  };
}

export function getAllSlugs(): string[] {
  return Array.from(getAllSlugsSet());
}

export function getAllCategories(locale: Locale = defaultLocale): string[] {
  const posts = getAllPosts(locale);
  const cats = new Set(posts.map((p) => p.category));
  return Array.from(cats).sort();
}
