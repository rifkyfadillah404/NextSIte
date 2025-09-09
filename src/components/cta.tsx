import { Rocket } from "lucide-react";
import Reveal from "@/components/reveal";

export default function CTA() {
  return (
    <section id="cta" className="relative overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800 py-20 md:py-28">
      {/* Enhanced ambient mesh gradients */}
      <div className="pointer-events-none absolute -top-20 left-1/2 h-64 w-[120vw] -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 right-0 h-60 w-80 rounded-full bg-gradient-to-tr from-amber-500/20 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 left-1/4 h-40 w-40 rounded-full bg-gradient-to-tr from-cyan-400/30 to-transparent blur-2xl" />

      <div className="mx-auto max-w-7xl px-4 text-center">
        <div className="mx-auto max-w-2xl">
          <Reveal
            as="div"
            className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-semibold text-white shadow-sm backdrop-blur"
          >
            <Rocket className="h-4 w-4 text-white" />
            Siap tingkatkan kehadiran online?
          </Reveal>
          <Reveal as="h2" delay={120} className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Konsultasi gratis untuk proyek websitemu
          </Reveal>
          <Reveal as="p" delay={200} className="mt-4 text-lg text-gray-200">
            Ceritakan kebutuhanmu. Kami bantu pilih teknologi terbaik dan paket layanan yang pas.
          </Reveal>

          <Reveal as="div" delay={280} className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="https://wa.me/6285780520587?text=Halo%20NextSite,%20saya%20butuh%20jasa%20pembuatan%20website"
              target="_blank"
              rel="noreferrer"
              className="btn-primary inline-flex items-center justify-center gap-2.5 px-6 py-3 text-base font-medium transition-all duration-300 hover:scale-105"
            >
              <Rocket className="h-5 w-5" /> Chat WhatsApp
            </a>
            <a
              href="mailto:hello@nextsite.id?subject=Konsultasi%20Pembuatan%20Website%20NextSite"
              className="btn-outline inline-flex items-center justify-center gap-2.5 px-6 py-3 text-base font-medium text-white border-white/30 bg-white/5 hover:bg-white/10 transition-all duration-300 hover:scale-105"
            >
              Kirim Email
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}