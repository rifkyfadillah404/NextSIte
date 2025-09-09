import Link from "next/link";
import { Github, Linkedin, Mail, Twitter, Rocket } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-white to-gray-100">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gray-300/60 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5">
          {/* Brand + Social */}
          <div className="lg:col-span-2">
            <Link href="/" className="group flex items-center gap-2 transition-transform hover:scale-105">
              <Rocket className="h-6 w-6 text-gray-700 transition-transform group-hover:rotate-12" />
              <span className="text-lg font-bold text-gray-900 transition-colors group-hover:text-blue-600">
                NextSite
              </span>
            </Link>
            <p className="mt-4 max-w-md text-gray-600">
              Jasa pembuatan website profesional: landing page, company profile, e‑commerce, hingga aplikasi web kustom.
              Cepat, modern, dan SEO‑friendly agar brand Anda tampil meyakinkan dan konversi meningkat.
            </p>

            <div className="mt-5 flex items-center gap-3">
              <a
                href="mailto:hello@nextsite.id"
                className="inline-flex items-center justify-center rounded-lg border border-gray-200 bg-white p-2.5 text-gray-700 transition-all duration-300 hover:scale-110 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
                aria-label="Email"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-lg border border-gray-200 bg-white p-2.5 text-gray-700 transition-all duration-300 hover:scale-110 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
                aria-label="Twitter"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-lg border border-gray-200 bg-white p-2.5 text-gray-700 transition-all duration-300 hover:scale-110 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
                aria-label="GitHub"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-lg border border-gray-200 bg-white p-2.5 text-gray-700 transition-all duration-300 hover:scale-110 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <div className="text-base font-bold text-gray-900">Product</div>
            <ul className="mt-4 space-y-3">
              <li><a href="#features" className="text-gray-600 transition-colors hover:text-blue-600">Features</a></li>
              <li><a href="#pricing" className="text-gray-600 transition-colors hover:text-blue-600">Pricing</a></li>
              <li><a href="#testimonials" className="text-gray-600 transition-colors hover:text-blue-600">Testimonials</a></li>
              <li><a href="#cta" className="text-gray-600 transition-colors hover:text-blue-600">Get Started</a></li>
            </ul>
          </div>

          <div>
            <div className="text-base font-bold text-gray-900">Company</div>
            <ul className="mt-4 space-y-3">
              <li><a href="#" className="text-gray-600 transition-colors hover:text-blue-600">About</a></li>
              <li><a href="#" className="text-gray-600 transition-colors hover:text-blue-600">Blog</a></li>
              <li><a href="#" className="text-gray-600 transition-colors hover:text-blue-600">Contact</a></li>
            </ul>
          </div>

          <div>
            <div className="text-base font-bold text-gray-900">Resources</div>
            <ul className="mt-4 space-y-3">
              <li><a href="#" className="text-gray-600 transition-colors hover:text-blue-600">Docs</a></li>
              <li><a href="#" className="text-gray-600 transition-colors hover:text-blue-600">Guides</a></li>
              <li><a href="#" className="text-gray-600 transition-colors hover:text-blue-600">Support</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="sm:col-span-2 md:col-span-2 lg:col-span-1">
            <div className="text-base font-bold text-gray-900">Stay up to date</div>
            <p className="mt-4 text-gray-600">Get tips and updates in your inbox.</p>
            <form className="mt-4 flex gap-2">
              <input
                type="email"
                placeholder="you@company.com"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
              />
              <button
                type="button"
                className="btn-primary inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-300 hover:scale-105"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-200 pt-7 text-center text-gray-500">
          © {new Date().getFullYear()} NextSite. All rights reserved.
        </div>
      </div>
    </footer>
  );
}