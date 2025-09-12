import { BarChart3, Globe, Settings, Shield, Sparkles, Users } from "lucide-react";
import Reveal from "@/components/reveal";

const features = [
  {
    title: "Desain Kustom",
    desc: "UI/UX profesional sesuai brand: clean, modern, dan fokus ke konversi.",
    Icon: Sparkles,
  },
  {
    title: "Responsif & Cepat",
    desc: "Skor performa tinggi, mobile-first, dan best practices Next.js + Tailwind.",
    Icon: Globe,
  },
  {
    title: "SEO & Analytics",
    desc: "Optimasi meta, schema, dan integrasi GA/GTM untuk insight yang akurat.",
    Icon: BarChart3,
  },
  {
    title: "Integrasi & Otomasi",
    desc: "Hubungkan ke CRM, WhatsApp, payment gateway, Headless CMS, hingga Zapier.",
    Icon: Settings,
  },
  {
    title: "Keamanan & Standar",
    desc: "Praktik keamanan yang baik, validasi input, dan update rutin.",
    Icon: Shield,
  },
  {
    title: "Maintenance & Support",
    desc: "Monitoring, backup, perbaikan bug, dan peningkatan berkelanjutan.",
    Icon: Users,
  },
];

export default function Features() {
  return (
    <section id="features" className="relative bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      {/* Ambient background elements */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[140vw] -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-200/10 via-purple-100/10 to-pink-200/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 right-0 h-64 w-80 rounded-full bg-gradient-to-tr from-indigo-200/10 to-transparent blur-3xl" />
      
      <div className="relative mx-auto max-w-6xl px-4 py-20 md:py-28">
        <Reveal as="div" className="mx-auto max-w-2xl text-center">
          <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border bg-white/90 px-4 py-1.5 text-xs font-semibold text-gray-800 shadow-sm backdrop-blur-sm">
            <Sparkles className="h-4 w-4 text-amber-500" />
            Layanan Unggulan
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
            Layanan yang kami tawarkan
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Solusi lengkap pembuatan website: dari desain, development, hingga maintenance.
          </p>
        </Reveal>

        <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ title, desc, Icon }, idx) => (
            <Reveal
              key={title}
              as="div"
              delay={idx * 80}
              className="group"
            >
              <div className="relative rounded-3xl p-px bg-gradient-to-br from-gray-200/50 to-gray-300/50 transition-all duration-500 group-hover:from-blue-200/50 group-hover:to-purple-200/50">
                <div className="rounded-3xl border bg-white/80 backdrop-blur-sm p-8 transition-all duration-500 group-hover:shadow-glow group-hover:-translate-y-1 relative overflow-hidden h-full">
                  {/* Icon container with enhanced styling */}
                  <div className="relative z-10 flex items-start gap-5">
                    <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-gray-100 to-gray-50 transition-all duration-500">
                      <Icon className="h-7 w-7 text-gray-700" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{title}</h3>
                      <p className="mt-3 text-gray-600 leading-relaxed">{desc}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}