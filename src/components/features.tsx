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
    <section id="features" className="bg-gradient-to-b from-white to-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
        <Reveal as="div" className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
            Layanan yang kami tawarkan
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Solusi lengkap pembuatan website: dari desain, development, hingga maintenance.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ title, desc, Icon }, idx) => (
            <Reveal
              key={title}
              as="div"
              delay={idx * 80}
              className="group"
            >
              <div className="relative rounded-3xl p-[1px] bg-gradient-to-br from-gray-200/50 to-gray-300/50 transition-all duration-500 group-hover:from-blue-200/70 group-hover:to-purple-200/70 group-hover:-translate-y-2">
                <div className="rounded-3xl border bg-white p-7 shadow-glow transition-all duration-300 group-hover:shadow-lg">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 group-hover:bg-gradient-to-br group-hover:from-blue-50 group-hover:to-purple-50 transition-colors duration-300">
                      <Icon className="h-6 w-6 text-gray-700 group-hover:text-blue-600 transition-colors duration-300" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">{title}</h3>
                  </div>
                  <p className="mt-4 text-gray-600">{desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}