"use client";

import { useEffect, useRef } from "react";
import { Locale } from "@/i18n/locales";
import { getT } from "@/i18n/translations";

// Giscus comments — powered by GitHub Discussions (free)
// Setup at https://giscus.app — fill in your repo details below:
// 1. Make your GitHub repo public
// 2. Enable Discussions in repo Settings
// 3. Install the giscus app: https://github.com/apps/giscus
// 4. Run the configurator at https://giscus.app and paste your IDs below

const GISCUS_CONFIG = {
  repo: "YOUR_GITHUB_USERNAME/YOUR_REPO_NAME",
  repoId: "YOUR_REPO_ID",
  category: "Announcements",
  categoryId: "YOUR_CATEGORY_ID",
  mapping: "pathname",
  reactionsEnabled: "1",
  emitMetadata: "0",
  inputPosition: "top",
  theme: "light",
};

interface CommentsProps {
  locale: Locale;
}

export default function Comments({ locale }: CommentsProps) {
  const t = getT(locale);
  const ref = useRef<HTMLDivElement>(null);
  const notConfigured = GISCUS_CONFIG.repo.includes("YOUR_GITHUB");

  useEffect(() => {
    if (!ref.current || notConfigured) return;

    const script = document.createElement("script");
    script.src = "https://giscus.app/client.js";
    Object.entries({
      "data-repo": GISCUS_CONFIG.repo,
      "data-repo-id": GISCUS_CONFIG.repoId,
      "data-category": GISCUS_CONFIG.category,
      "data-category-id": GISCUS_CONFIG.categoryId,
      "data-mapping": GISCUS_CONFIG.mapping,
      "data-reactions-enabled": GISCUS_CONFIG.reactionsEnabled,
      "data-emit-metadata": GISCUS_CONFIG.emitMetadata,
      "data-input-position": GISCUS_CONFIG.inputPosition,
      "data-theme": GISCUS_CONFIG.theme,
      // Giscus supports: fr, en, de, es + more
      "data-lang": document.documentElement.lang || "fr",
    }).forEach(([k, v]) => script.setAttribute(k, v));
    script.crossOrigin = "anonymous";
    script.async = true;
    ref.current.appendChild(script);
  }, [notConfigured]);

  return (
    <section className="mt-10 border-t border-frog-cream-dark pt-8">
      <h2 className="font-display text-2xl text-frog-green-dark mb-6">{t.comments.title}</h2>
      {notConfigured ? (
        <div className="bg-frog-cream-dark rounded-xl p-6 font-sans text-sm text-frog-muted">
          <p className="font-medium text-frog-brown mb-2">{t.comments.setupRequired}</p>
          <p>
            {t.comments.setupDesc}{" "}
            <a href="https://giscus.app" target="_blank" rel="noreferrer" className="text-frog-green underline">
              giscus.app
            </a>
          </p>
        </div>
      ) : (
        <div ref={ref} />
      )}
    </section>
  );
}
