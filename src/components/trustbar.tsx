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
    <section aria-label="Trusted by" className="bg-gradient-to-b from-white to-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-14 md:py-20">
        <Reveal as="div" className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-gray-600">
            Dipercaya brand & dibangun dengan stack populer
          </p>
        </Reveal>

        <Reveal as="div" delay={120} className="mt-10 relative group">
          <div className="overflow-hidden rounded-xl bg-white/50 p-2 shadow-sm backdrop-blur-sm">
            <div className="flex flex-nowrap items-center gap-16 py-4 will-change-transform animate-[scroll-right_28s_linear_infinite] group-hover:[animation-play-state:paused]">
              {loop.map((it, idx) => (
                <span
                  key={it.name + idx}
                  className="inline-flex h-20 w-40 items-center justify-center opacity-70 transition-all duration-300 hover:opacity-100 hover:scale-110"
                  title={it.name}
                >
                  <i className={`${it.className} text-5xl md:text-6xl`} aria-hidden="true" />
                  <span className="sr-only">{it.name}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-white to-transparent" />
        </Reveal>
      </div>
    </section>
  );
}