import Reveal from "@/components/reveal";

export default function Trustbar() {
  const icons = [
    { name: "React", className: "devicon-react-original colored" },
    { name: "Next.js", className: "devicon-nextjs-original" },
    { name: "Express", className: "devicon-express-original" },
    { name: "Node.js", className: "devicon-nodejs-plain colored" },
    { name: "Tailwind CSS", className: "devicon-tailwindcss-original colored" },
    { name: "TypeScript", className: "devicon-typescript-plain colored" },
    { name: "Laravel", className: "devicon-laravel-plain colored" },
    { name: "Flutter", className: "devicon-flutter-plain colored" },
    { name: "JavaScript", className: "devicon-javascript-plain colored" },
    { name: "Python", className: "devicon-python-plain colored" },
    { name: "Go", className: "devicon-go-plain colored" },
    { name: "PHP", className: "devicon-php-plain colored" },
    { name: "MongoDB", className: "devicon-mongodb-plain colored" },
    { name: "MySQL", className: "devicon-mysql-plain colored" },
    { name: "Redis", className: "devicon-redis-plain colored" },
    { name: "Docker", className: "devicon-docker-plain colored" },
  ];

  // duplicate for seamless marquee loop
  const loop = [...icons, ...icons];

  return (
    <section aria-label="Technologies" className="relative py-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/20 via-white to-purple-50/20 dark:from-gray-900 dark:via-gray-900 dark:to-gray-900/50"></div>
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal as="div" className="text-center mb-16">
          <h2 className="text-lg font-semibold text-indigo-600 dark:text-indigo-400 tracking-wide uppercase" style={{ fontFamily: 'Aptos, sans-serif' }}>
            Teknologi Terdepan
          </h2>
          <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Dibangun dengan Stack Populer
          </p>
        </Reveal>

        <Reveal as="div" delay={120} className="relative group">
          <div className="overflow-hidden py-8">
            <div className="flex flex-nowrap items-center gap-24 py-4 will-change-transform animate-[scroll-right_25s_linear_infinite] group-hover:[animation-play-state:paused]">
              {loop.map((it, idx) => (
                <div
                  key={it.name + idx}
                  className="inline-flex items-center justify-center"
                  title={it.name}
                >
                  <i className={`${it.className} text-6xl md:text-7xl transition-all duration-300 hover:scale-110`} aria-hidden="true" />
                  <span className="sr-only">{it.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Gradient overlays for smooth fade effect */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-white dark:from-gray-900 to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-white dark:from-gray-900 to-transparent z-10" />
        </Reveal>
      </div>
    </section>
  );
}