"use client";

import Header from "@/components/Header";
import SystemOverview from "@/components/SystemOverview";
import { useLocale } from "@/hooks/useLocale";
import { useRouter } from "next/navigation";

export default function ConceptPage() {
  const { locale, setLocale } = useLocale();
  const router = useRouter();

  return (
    <>
      <Header locale={locale} setLocale={setLocale} />
      <div className="pt-14 min-h-screen">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <SystemOverview
            locale={locale}
            onContinue={() => router.push("/guide")}
          />
        </div>
      </div>
    </>
  );
}
