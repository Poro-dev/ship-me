"use client";

import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import { useLocale } from "@/hooks/useLocale";

export default function Home() {
  const { locale, setLocale } = useLocale();

  return (
    <>
      <Header locale={locale} setLocale={setLocale} />
      <main className="flex-1">
        <HeroSection locale={locale} />
      </main>
    </>
  );
}
