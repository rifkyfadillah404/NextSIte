import { Star, Quote } from "lucide-react";
import Reveal from "@/components/reveal";

type Testimonial = {
  name: string;
  role: string;
  quote: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Aisyah",
    role: "Founder, NusaPay",
    quote:
      "NextSite bantu kami rilis website yang rapi dan cepat. Trust meningkat dan lead masuk lebih konsisten.",
  },
  {
    name: "Dimas",
    role: "PM, Sagara Studio",
    quote:
      "Eksekusi solid. Desain clean, performa kencang, dan SEO rapih. Onboarding klien jauh lebih mudah.",
  },
  {
    name: "Kevin",
    role: "CTO, FoodiFY",
    quote:
      "Integrasi payment dan WhatsApp berjalan mulus. Tim responsif dan hasilnya sesuai ekspektasi.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative bg-gradient-to-b from-gray-50 to-white py-20 md:py-28">
      {/* Decorative elements */}
      <div className="pointer-events-none absolute left-1/4 top-10 h-32 w-32 rounded-full bg-gradient-to-br from-blue-100/40 to-purple-100/40 blur-xl" />
      <div className="pointer-events-none absolute right-1/3 bottom-10 h-40 w-40 rounded-full bg-gradient-to-br from-amber-100/40 to-pink-100/40 blur-xl" />
      
      <div className="mx-auto max-w-6xl px-4">
        <Reveal as="div" className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2.5 rounded-full border bg-white px-4 py-1.5 text-sm font-semibold text-gray-800 shadow-sm">
            <Star className="h-4 w-4 text-amber-500 fill-current" />
            Dipercaya klien bisnis & startup
          </div>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
            Apa kata klien kami
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Hasil nyata dari bisnis yang go‑online bersama NextSite.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t, idx) => (
            <Reveal
              key={t.name}
              as="figure"
              delay={idx * 90}
              className="group"
            >
              <div className="relative rounded-3xl p-[1px] bg-gradient-to-br from-gray-200/50 to-gray-300/50 transition-all duration-500 group-hover:from-blue-200/70 group-hover:to-purple-200/70 group-hover:-translate-y-2">
                <div className="relative rounded-3xl border bg-white p-7 shadow-glow transition-all duration-300 group-hover:shadow-lg">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-amber-400 fill-current" />
                    ))}
                  </div>
                  <Quote className="absolute right-6 top-6 h-6 w-6 text-gray-300" />
                  <blockquote className="text-gray-800 text-lg">“{t.quote}”</blockquote>
                  <figcaption className="mt-6 border-t pt-5">
                    <div className="font-bold text-gray-900">{t.name}</div>
                    <div className="text-gray-600">{t.role}</div>
                  </figcaption>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}