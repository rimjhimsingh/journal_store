import React from "react";

// Gen Z pastel, bubbly redesign of the Journals landing page
// Drop-in React component (TailwindCSS required). No external libs.

const products = [
  {
    id: 1,
    name: "Classic Hardcover Journal",
    blurb: "200 gsm dot‑grid, lays flat",
    price: "$24",
    tag: "Bestie",
  },
  {
    id: 2,
    name: "Vegan Leather Notebook",
    blurb: "Recycled, lined, 120 pages",
    price: "$19",
    tag: "New",
  },
  {
    id: 3,
    name: "Undated Daily Planner",
    blurb: "Plan • Focus • Reflect",
    price: "$29",
    tag: "Glow Up",
  },
  {
    id: 4,
    name: "Pocket Sketchbook",
    blurb: "Cold‑press 5×8 in",
    price: "$16",
    tag: "Artsie",
  },
];

const features = [
  {
    title: "Sooo Smooth ✍️",
    text: "Fountain‑pen friendly 100–120 gsm paper across the core line.",
  },
  {
    title: "Planet Cute 🌱",
    text: "FSC paper + plastic‑free packaging + carbon‑offset shipping.",
  },
  {
    title: "Lay‑Flat, Slay‑Flat 💅",
    text: "Opens flat for dreamy spreads and doodles.",
  },
  {
    title: "No Stress ✅",
    text: "30‑day trial. Don’t vibe? Send it back, easy.",
  },
];

const faqs = [
  {
    q: "Paper weight?",
    a: "Journals: 100–120 gsm. Sketch: 180–200 gsm for wet media.",
  },
  {
    q: "International shipping?",
    a: "Yes! Rates at checkout, carbon‑offset by default.",
  },
  {
    q: "Layouts?",
    a: "Lined, dot‑grid, and blank—pick your flow on the product page.",
  },
  { q: "Refills?", a: "Yep—for binder + traveler sizes." },
];

function SparkleBlob({ className }) {
  return (
    <div
      className={`pointer-events-none absolute rounded-full blur-3xl opacity-70 ${className}`}
    />
  );
}

function Sticker({ children }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-white/70 px-2.5 py-1 text-xs font-semibold text-fuchsia-700 ring-1 ring-pink-200 shadow-sm">
      {children}
    </span>
  );
}

function SectionLabel({ children }) {
  return (
    <div className="mb-3">
      <span className="inline-block rounded-full bg-gradient-to-r from-pink-100 via-rose-100 to-violet-100 px-3 py-1 text-xs font-semibold tracking-wide text-fuchsia-700 ring-1 ring-pink-200">
        {children}
      </span>
    </div>
  );
}

function PlaceholderImage() {
  return (
    <svg
      viewBox="0 0 400 300"
      role="img"
      aria-label="Notebook placeholder image"
      className="w-full h-48 rounded-2xl bg-gradient-to-br from-pink-100 via-sky-100 to-purple-100 text-sky-400"
    >
      <defs>
        <linearGradient id="g" x1="0" x2="1">
          <stop offset="0%" stopColor="#fce7f3" />
          <stop offset="50%" stopColor="#e0f2fe" />
          <stop offset="100%" stopColor="#ede9fe" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#g)" rx="20" />
      <g stroke="currentColor" strokeWidth="2" opacity="0.5">
        <line x1="30" y1="60" x2="370" y2="60" />
        <line x1="30" y1="95" x2="370" y2="95" />
        <line x1="30" y1="130" x2="370" y2="130" />
        <line x1="30" y1="165" x2="370" y2="165" />
      </g>
      <rect x="40" y="210" width="120" height="16" rx="8" fill="#fbcfe8" />
      <rect x="40" y="235" width="200" height="12" rx="6" fill="#ddd6fe" />
    </svg>
  );
}

export default function JournalsLandingPagePastel() {
  return (
    <div className="min-h-screen bg-pink-50 text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-pink-200/70 bg-white/70 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-2xl bg-gradient-to-br from-fuchsia-500 to-violet-500 shadow" />
              <span className="text-lg font-black tracking-tight">
                Journals Co
              </span>
              <Sticker>✨ pastel</Sticker>
            </div>
            <nav className="hidden items-center gap-6 md:flex">
              <a
                href="#products"
                className="text-sm font-medium text-slate-700 hover:text-slate-900"
              >
                Shop
              </a>
              <a
                href="#features"
                className="text-sm font-medium text-slate-700 hover:text-slate-900"
              >
                Why us
              </a>
              <a
                href="#stories"
                className="text-sm font-medium text-slate-700 hover:text-slate-900"
              >
                Stories
              </a>
              <a
                href="#faq"
                className="text-sm font-medium text-slate-700 hover:text-slate-900"
              >
                FAQ
              </a>
            </nav>
            <div className="flex items-center gap-3">
              <button className="hidden rounded-full border border-pink-200/80 bg-white px-4 py-2 text-sm font-semibold text-fuchsia-700 shadow-sm hover:bg-pink-50 md:inline-block">
                Sign in
              </button>
              <button className="rounded-full bg-fuchsia-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-fuchsia-500">
                Shop now
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <SparkleBlob className="-right-16 top-10 h-44 w-44 bg-fuchsia-200" />
        <SparkleBlob className="-left-10 bottom-10 h-56 w-56 bg-sky-200" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(80%_60%_at_50%_-20%,#fce7f3,transparent)]" />
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24 lg:px-8">
          <div>
            <SectionLabel>✨ New Season • Autumn 2025</SectionLabel>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              Scribble your story in color ✨
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-700">
              Pastel‑perfect journals, planners, and accessories to capture
              gold‑star ideas, hot takes, and daily wins—one cute page at a
              time.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#products"
                className="rounded-full bg-fuchsia-600 px-5 py-3 text-sm font-semibold text-white shadow hover:bg-fuchsia-500"
              >
                Browse best sellers
              </a>
              <a
                href="#features"
                className="rounded-full border border-pink-200/80 px-5 py-3 text-sm font-semibold text-fuchsia-700 hover:bg-pink-50"
              >
                Why our paper
              </a>
            </div>
            <div className="mt-6 flex items-center gap-3 text-sm text-slate-700">
              <Sticker>Free shipping $50+</Sticker>
              <Sticker>30‑day trial</Sticker>
              <Sticker>Plastic‑free</Sticker>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-6 -z-10 rounded-3xl bg-gradient-to-br from-pink-100 to-sky-100 blur-2xl" />
            <div className="rounded-3xl border border-pink-200 bg-white p-4 shadow-xl">
              <PlaceholderImage />
            </div>
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section
        aria-label="trusted by"
        className="border-y border-pink-200/80 bg-pink-50/80 py-3"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-6 px-4 text-xs font-medium tracking-wide text-slate-600 sm:gap-10 sm:text-sm">
          <span>Trusted by 250,000+ writers</span>
          <span>•</span>
          <span>4.8/5 average rating</span>
          <span>•</span>
          <span>FSC‑certified paper</span>
        </div>
      </section>

      {/* Products */}
      <section
        id="products"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <SectionLabel>Featured</SectionLabel>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Best sellers 💖
            </h2>
          </div>
          <a
            href="#"
            className="text-sm font-semibold text-fuchsia-700 underline-offset-4 hover:underline"
          >
            View all
          </a>
        </div>
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <li
              key={p.id}
              className="group rounded-3xl border border-pink-200 bg-white p-3 shadow-sm transition hover:shadow-lg"
            >
              <div className="relative overflow-hidden rounded-2xl">
                <PlaceholderImage />
                <div className="absolute left-3 top-3">
                  <Sticker>{p.tag}</Sticker>
                </div>
              </div>
              <div className="p-2">
                <h3 className="mt-2 text-base font-semibold group-hover:underline">
                  {p.name}
                </h3>
                <p className="mt-1 text-sm text-slate-600">{p.blurb}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-sm font-bold text-fuchsia-700">
                    {p.price}
                  </span>
                  <button className="rounded-full border border-pink-200/80 px-3 py-1.5 text-xs font-semibold text-fuchsia-700 transition hover:bg-pink-50">
                    Add to cart
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Features */}
      <section
        id="features"
        className="relative overflow-hidden border-y border-pink-200/80 bg-gradient-to-br from-pink-50 to-sky-50"
      >
        <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-pink-100 to-sky-100 blur-3xl" />
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-8">
            <SectionLabel>Why us</SectionLabel>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Paper you can feel 💗
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-700">
              We tested tons of mills to find the perfect balance of tooth,
              opacity, and dry time—so your pages look as good as your ideas.
            </p>
          </div>
          <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <div
                key={i}
                className="rounded-3xl border border-violet-200 bg-white p-6 shadow-sm"
              >
                <dt className="text-sm font-bold">{f.title}</dt>
                <dd className="mt-2 text-sm text-slate-700">{f.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Stories */}
      <section
        id="stories"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="mb-8">
          <SectionLabel>Stories</SectionLabel>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            What our writers say ✨
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              name: "Aisha K.",
              quote:
                "No ghosting, no feathering. First journal I finished cover to cover.",
            },
            {
              name: "Marco L.",
              quote:
                "The undated planner built a reflection habit in two weeks.",
            },
            {
              name: "Rin P.",
              quote: "Lay‑flat binding = writing across the gutter is a dream.",
            },
          ].map((t, i) => (
            <figure
              key={i}
              className="rounded-3xl border border-sky-200 bg-white p-6 shadow-sm"
            >
              <blockquote className="text-slate-800">“{t.quote}”</blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-slate-700">
                — {t.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="relative overflow-hidden border-y border-pink-200/80 bg-gradient-to-br from-fuchsia-100 to-sky-100">
        <div className="absolute inset-0 -z-10 opacity-30" aria-hidden>
          <div className="mx-auto h-full max-w-7xl bg-[radial-gradient(70%_50%_at_50%_50%,white,transparent)]" />
        </div>
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2">
            <div>
              <SectionLabel>10% off first order</SectionLabel>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Join the notebook club 💌
              </h2>
              <p className="mt-2 max-w-lg text-sm text-slate-700">
                Fresh drops, prompts, and stationery tips—straight to your
                inbox.
              </p>
            </div>
            <form
              className="flex w-full items-center gap-3"
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thanks! Check your email for a welcome note.");
              }}
            >
              <input
                type="email"
                required
                aria-label="Email address"
                placeholder="you@address.com"
                className="h-11 w-full flex-1 rounded-full border border-fuchsia-200 bg-white px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-fuchsia-300"
              />
              <button className="h-11 rounded-full bg-fuchsia-600 px-5 text-sm font-semibold text-white shadow hover:bg-fuchsia-500">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="mb-8">
          <SectionLabel>FAQ</SectionLabel>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            You asked. We answered. 💬
          </h2>
        </div>
        <div className="divide-y divide-violet-200 overflow-hidden rounded-3xl border border-violet-200 bg-white">
          {faqs.map((f, i) => (
            <details key={i} className="group open:bg-violet-50/60">
              <summary className="cursor-pointer list-none px-6 py-5 font-semibold marker:hidden">
                <div className="flex items-center justify-between">
                  <span>{f.q}</span>
                  <span className="text-violet-400 transition group-open:rotate-45">
                    ＋
                  </span>
                </div>
              </summary>
              <div className="px-6 pb-6 text-sm text-slate-700">{f.a}</div>
            </details>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-pink-200/80">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-fuchsia-500 to-violet-500" />
                <span className="text-lg font-bold tracking-tight">
                  Journals Co
                </span>
              </div>
              <p className="text-sm text-slate-600">
                Tools for thinking: journals, planners, and
                accessories—thoughtfully crafted and responsibly made.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold">Shop</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                <li>
                  <a href="#products" className="hover:underline">
                    Journals
                  </a>
                </li>
                <li>
                  <a href="#products" className="hover:underline">
                    Planners
                  </a>
                </li>
                <li>
                  <a href="#products" className="hover:underline">
                    Accessories
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold">Company</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                <li>
                  <a href="#" className="hover:underline">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Sustainability
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Careers
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold">Help</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                <li>
                  <a href="#faq" className="hover:underline">
                    Shipping & returns
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:underline">
                    Support
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:underline">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-10 flex items-center justify-between border-t border-pink-200 pt-6 text-xs text-slate-600">
            <p>
              © {new Date().getFullYear()} Journals Co. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:underline">
                Privacy
              </a>
              <a href="#" className="hover:underline">
                Terms
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
