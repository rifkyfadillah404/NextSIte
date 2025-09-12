import { Rocket, Shield, Sparkles } from "lucide-react";
import Image from "next/image";
import Reveal from "@/components/reveal";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-100"
    >
      {/* Enhanced ambient gradients */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[140vw] -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-200/20 via-purple-100/20 to-pink-200/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 right-0 h-64 w-80 rounded-full bg-gradient-to-tr from-indigo-200/20 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 left-1/4 h-40 w-40 rounded-full bg-gradient-to-tr from-amber-200/30 to-transparent blur-2xl" />

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-24 md:grid-cols-2 md:py-32">
        {/* Copy */}
        <Reveal as="div" className="flex flex-col justify-center">
          <Reveal
            as="div"
            delay={50}
            className="mb-5 inline-flex items-center gap-2.5 rounded-full border bg-white/90 px-4 py-1.5 text-xs font-semibold text-gray-800 shadow-sm backdrop-blur-sm"
          >
            <Sparkles className="h-4 w-4 text-amber-500" />
            NextSite — Jasa Pembuatan Website
          </Reveal>

          <Reveal
            as="h1"
            delay={120}
            className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl"
          >
            Website profesional untuk bisnismu
          </Reveal>
          <Reveal as="p" delay={180} className="mt-5 text-lg text-gray-600">
            Kami membuat landing page, company profile, e‑commerce, dan aplikasi web custom.
            Cepat, modern, dan SEO‑friendly agar brand kamu tampil meyakinkan dan konversi meningkat.
          </Reveal>

          <Reveal as="div" delay={240} className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#cta" className="btn-primary inline-flex items-center gap-2.5 px-6 py-3 text-base font-medium">
              <Rocket className="h-5 w-5" /> Konsultasi Gratis
            </a>
            <a href="#features" className="btn-outline inline-flex items-center gap-2.5 px-6 py-3 text-base font-medium">
              Lihat Layanan
            </a>
          </Reveal>

          <Reveal as="div" delay={300} className="mt-8 flex items-center gap-3 text-sm text-gray-500">
            <Shield className="h-5 w-5 text-green-600" />
            Garansi kepuasan & support 30 hari.
          </Reveal>
        </Reveal>

        {/* Visual with enhanced animation */}
        <Reveal as="div" delay={120} className="relative">
          {/* Enhanced gradient ring frame with animation */}
          <div className="absolute -inset-8 -z-10 rounded-3xl bg-gradient-to-tr from-blue-300/30 via-purple-200/30 to-pink-300/30 blur-2xl animate-pulse" />
          <div className="relative mx-auto aspect-[4/3] w-full max-w-md overflow-hidden rounded-2xl border border-black/5 bg-white shadow-glow md:max-w-lg animate-float-y transition-transform duration-700 hover:scale-105">
            <Image
              src="/assets/logo2.jpg"
              alt="Contoh website NextSite"
              fill
              sizes="(min-width: 1024px) 512px, (min-width: 768px) 50vw, 90vw"
              className="object-cover"
              priority
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}