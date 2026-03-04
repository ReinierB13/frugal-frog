"use client";

import { useState } from "react";
import { Locale } from "@/i18n/locales";
import { getT } from "@/i18n/translations";

interface NewsletterFormProps {
  locale: Locale;
}

export default function NewsletterForm({ locale }: NewsletterFormProps) {
  const t = getT(locale);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setStatus("success");
        setMessage(t.newsletter.successMsg);
        setEmail("");
      } else {
        throw new Error("Server error");
      }
    } catch {
      setStatus("error");
      setMessage(t.newsletter.errorMsg);
    }
  }

  return (
    <div className="bg-frog-green-dark rounded-2xl p-8 md:p-12 text-center text-frog-cream">
      <div className="text-4xl mb-3">📬</div>
      <h2 className="font-display text-2xl md:text-3xl mb-2">{t.newsletter.title}</h2>
      <p className="font-sans text-frog-green-light text-sm md:text-base mb-6 max-w-md mx-auto">
        {t.newsletter.subtitle}
      </p>

      {status === "success" ? (
        <div className="bg-frog-green rounded-xl px-6 py-4 inline-block">
          <p className="font-sans text-sm font-medium">{message}</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.newsletter.placeholder}
            className="flex-1 bg-white text-frog-charcoal rounded-lg px-4 py-2.5 font-sans text-sm
                       placeholder:text-frog-muted focus:outline-none focus:ring-2 focus:ring-frog-terracotta"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="bg-frog-terracotta text-white font-sans font-medium text-sm px-6 py-2.5
                       rounded-lg hover:bg-frog-terracotta-dark transition-colors disabled:opacity-60"
          >
            {status === "loading" ? t.newsletter.subscribing : t.newsletter.subscribeBtn}
          </button>
        </form>
      )}

      {status === "error" && (
        <p className="font-sans text-xs text-red-300 mt-3">{message}</p>
      )}

      <p className="font-sans text-xs text-frog-green-light mt-4">{t.newsletter.noSpam}</p>
    </div>
  );
}
