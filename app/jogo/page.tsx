import type { Metadata } from "next";
import { Gamepad2 } from "lucide-react";
import { SITE_URL } from "@/lib/site";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { GameEmbed } from "@/components/jogo/GameEmbed";

export const metadata: Metadata = {
  title: "Circuito Mancha Verde • Jogo Oficial AJAVP",
  description:
    "Joga o Circuito Mancha Verde, o arcade oficial da AJAVP em Vilar do Pinheiro. Compete no ranking global Trono Mancha Verde!",
  alternates: {
    canonical: `${SITE_URL}/jogo`,
  },
  openGraph: {
    title: "Circuito Mancha Verde • Jogo Oficial AJAVP",
    description:
      "Arcade oficial da AJAVP em Vilar do Pinheiro. Estreia sábado, 19 de dezembro às 14h00.",
    url: `${SITE_URL}/jogo`,
    siteName: "AJAVP",
    locale: "pt_PT",
    type: "website",
    images: [
      {
        url: "/assets/images/og-share.jpg",
        width: 1200,
        height: 630,
        alt: "Circuito Mancha Verde - AJAVP",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Circuito Mancha Verde • AJAVP",
    description: "Joga o arcade oficial da AJAVP e conquista o Trono Mancha Verde.",
    images: ["/assets/images/og-share.jpg"],
  },
};

export default function JogoPage() {
  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-dvh text-slate-800 dark:text-slate-100 transition-colors">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
        <Breadcrumbs
          items={[
            { label: "O Clube", href: "/associacao" },
            { label: "Circuito Mancha Verde" },
          ]}
        />

        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-900 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-400/30 text-xs font-black uppercase tracking-wider">
            <Gamepad2 className="w-4 h-4" />
            <span>Arcade Oficial AJAVP</span>
          </div>
          <h1 className="font-heading font-black text-3xl sm:text-5xl text-brand-navy dark:text-white tracking-tight">
            Circuito Mancha Verde
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Supera os desafios das modalidades da AJAVP e entra no ranking oficial Trono Mancha Verde.
          </p>
        </div>

        <GameEmbed />
      </section>
    </div>
  );
}
