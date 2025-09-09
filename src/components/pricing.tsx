import { CheckCircle2 } from "lucide-react";
import Reveal from "@/components/reveal";

const tiers = [
  {
    name: "Basic",
    price: "Rp1,5jt",
    desc: "Landing page profesional untuk validasi bisnis/produk.",
    features: ["Desain kustom 1 halaman", "Responsif & cepat", "Formulir kontak/WhatsApp", "Optimasi SEO dasar"],
    cta: { label: "Konsultasi via WhatsApp", href: "https://wa.me/6281234567890?text=Halo%20NextSite,%20saya%20minat%20paket%20Basic" },
    highlight: false,
  },
  {
    name: "Business",
    price: "Rp4,5jt",
    desc: "Company profile lengkap dengan beberapa halaman & integrasi.",
    features: ["Desain multi-halaman (hingga 6)", "Integrasi CMS/Blog opsional", "Optimasi SEO + Analytics", "Integrasi WA/Email/CRM"],
    cta: { label: "Diskusi Paket Business", href: "https://wa.me/6281234567890?text=Halo%20NextSite,%20saya%20minat%20paket%20Business" },
    highlight: true,
  },
  {
    name: "Pro",
    price: "Rp9jt+",
    desc: "Custom web/e‑commerce dengan fitur sesuai kebutuhan.",
    features: ["Arsitektur kustom", "Integrasi payment gateway", "Komponen & dashboard khusus", "Maintenance & support prioritas"],
    cta: { label: "Jadwalkan Konsultasi", href: "mailto:hello@nextsite.id?subject=Konsultasi%20Paket%20Pro%20NextSite" },
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-gradient-to-b from-white to-gray-50 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal as="div" className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
            Paket fleksibel untuk kebutuhanmu
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Transparan, bisa dikustom, dan fokus hasil. Harga dapat disesuaikan dengan scope proyek.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {tiers.map((tier, idx) => (
            <Reveal
              key={tier.name}
              as="div"
              delay={idx * 100}
              className="group"
            >
              <div
                className={`relative rounded-3xl p-[1px] transition-all duration-500 group-hover:-translate-y-2 ${
                  tier.highlight
                    ? "bg-gradient-to-br from-blue-300/70 via-purple-300/70 to-pink-300/70 scale-105"
                    : "bg-gradient-to-br from-gray-200/50 to-gray-300/50"
                }`}
              >
                <div
                  className={`rounded-3xl border bg-white p-7 shadow-glow transition-all duration-300 ${
                    tier.highlight ? "shadow-lg bg-gradient-to-b from-white to-gray-50" : "group-hover:shadow-lg"
                  }`}
                >
                  {tier.highlight && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 px-4 py-1 text-xs font-bold text-white">
                      POPULAR
                    </div>
                  )}
                  <div className="flex items-baseline justify-between">
                    <h3 className="text-xl font-bold text-gray-900">{tier.name}</h3>
                    <div className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                      {tier.price}
                    </div>
                  </div>
                  <p className="mt-3 text-gray-600">{tier.desc}</p>
 
                  <ul className="mt-7 space-y-3 text-gray-700">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" /> 
                        <span className="text-gray-700">{f}</span>
                      </li>
                    ))}
                  </ul>
 
                  <a
                    href={tier.cta.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`mt-8 inline-flex w-full items-center justify-center rounded-lg px-5 py-3 text-base font-medium transition-all duration-300 hover:scale-105 ${
                      tier.highlight ? "btn-primary" : "btn-outline"
                    }`}
                  >
                    {tier.cta.label}
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}