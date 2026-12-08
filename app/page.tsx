type Person = { initials: string; gradient: string };

const people: Person[] = [
  { initials: "MA", gradient: "from-orange-300 to-rose-400" },
  { initials: "JK", gradient: "from-sky-300 to-indigo-400" },
  { initials: "LO", gradient: "from-emerald-300 to-teal-500" },
  { initials: "RS", gradient: "from-amber-200 to-orange-400" },
  { initials: "TN", gradient: "from-fuchsia-300 to-purple-500" },
];

function Avatar({
  person,
  size = "h-9 w-9",
  ring = true,
}: {
  person: Person;
  size?: string;
  ring?: boolean;
}) {
  return (
    <span
      className={`${size} ${ring ? "ring-2 ring-background" : ""} inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${person.gradient} text-[11px] font-semibold text-white`}
    >
      {person.initials}
    </span>
  );
}

function Logo() {
  return (
    <a href="#" className="flex items-center gap-2">
      <span className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-foreground">
        <span className="h-3.5 w-3.5 rounded-full bg-ember" />
        <span className="absolute bottom-1.5 h-1 w-4 rounded-full bg-background/30" />
      </span>
      <span className="text-lg font-semibold tracking-tight">hearth</span>
    </a>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-30 border-b border-foreground/5 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Logo />
        <nav className="hidden items-center gap-8 text-sm text-foreground/70 md:flex">
          <a href="#features" className="transition-colors hover:text-foreground">Features</a>
          <a href="#circles" className="transition-colors hover:text-foreground">Circles</a>
          <a href="#stories" className="transition-colors hover:text-foreground">Stories</a>
          <a href="#" className="transition-colors hover:text-foreground">Safety</a>
        </nav>
        <div className="flex items-center gap-3">
          <a href="#" className="hidden text-sm font-medium text-foreground/80 hover:text-foreground sm:block">
            Log in
          </a>
          <a
            href="#"
            className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
          >
            Get the app
          </a>
        </div>
      </div>
    </header>
  );
}

function PhoneMockup() {
  return (
    <div className="relative mx-auto w-[290px] sm:w-[310px]">
      {/* glow */}
      <div className="absolute -inset-10 -z-10 rounded-full bg-gradient-to-tr from-ember/30 via-amber-200/40 to-sky/60 blur-3xl" />

      <div className="rounded-[2.75rem] border border-foreground/10 bg-foreground p-2.5 shadow-2xl shadow-foreground/20">
        <div className="overflow-hidden rounded-[2.25rem] bg-background">
          {/* status bar */}
          <div className="flex items-center justify-between px-6 pt-3 text-[10px] font-semibold">
            <span>9:41</span>
            <span className="h-5 w-20 rounded-full bg-foreground" />
            <span className="flex gap-1">
              <span className="h-2 w-3 rounded-sm bg-foreground/80" />
              <span className="h-2 w-4 rounded-sm bg-foreground/80" />
            </span>
          </div>

          {/* app header */}
          <div className="flex items-center justify-between px-5 pb-3 pt-4">
            <span className="font-display text-2xl italic">Your circles</span>
            <span className="h-7 w-7 rounded-full bg-gradient-to-br from-orange-300 to-rose-400" />
          </div>

          {/* stories row */}
          <div className="flex gap-3 px-5 pb-4">
            {people.map((p, i) => (
              <div key={p.initials} className="flex flex-col items-center gap-1">
                <span
                  className={`rounded-full p-[2px] ${i < 3 ? "bg-gradient-to-tr from-ember to-amber-400" : "bg-foreground/10"}`}
                >
                  <Avatar person={p} size="h-10 w-10" />
                </span>
              </div>
            ))}
          </div>

          {/* post */}
          <div className="mx-3 mb-3 rounded-3xl bg-white p-3 shadow-sm">
            <div className="flex items-center gap-2">
              <Avatar person={people[2]} size="h-7 w-7" ring={false} />
              <div className="leading-tight">
                <p className="text-xs font-semibold">Lola O.</p>
                <p className="text-[10px] text-foreground/50">Sunday Hikers · 12m</p>
              </div>
            </div>
            <div className="mt-3 h-36 overflow-hidden rounded-2xl bg-gradient-to-b from-sky to-emerald-200">
              <div className="relative h-full w-full">
                <span className="absolute right-6 top-5 h-8 w-8 rounded-full bg-amber-100" />
                <span className="absolute -bottom-6 -left-4 h-24 w-40 rounded-[50%] bg-moss/70" />
                <span className="absolute -bottom-10 left-16 h-28 w-48 rounded-[50%] bg-moss" />
              </div>
            </div>
            <p className="mt-2.5 text-[11px] leading-snug text-foreground/80">
              Made it to the ridge before the fog rolled in. Same time next week?
            </p>
            <div className="mt-2.5 flex items-center gap-3 text-[10px] text-foreground/50">
              <span className="rounded-full bg-ember-soft px-2 py-0.5 font-medium text-ember">♥ 24</span>
              <span>8 replies</span>
            </div>
          </div>

          {/* second post peek */}
          <div className="mx-3 mb-4 rounded-3xl bg-white p-3 shadow-sm">
            <div className="flex items-center gap-2">
              <Avatar person={people[1]} size="h-7 w-7" ring={false} />
              <div className="leading-tight">
                <p className="text-xs font-semibold">Jun K.</p>
                <p className="text-[10px] text-foreground/50">Book Club · 1h</p>
              </div>
            </div>
            <div className="mt-2.5 flex items-center gap-2 rounded-2xl bg-background px-3 py-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-foreground text-[8px] text-background">
                ▶
              </span>
              <span className="flex flex-1 items-center gap-[3px]">
                {[3, 6, 9, 5, 11, 7, 4, 8, 12, 6, 3, 7, 10, 5, 8, 4].map((h, i) => (
                  <span key={i} className="w-[3px] rounded-full bg-foreground/40" style={{ height: h * 1.5 }} />
                ))}
              </span>
              <span className="text-[9px] text-foreground/50">0:42</span>
            </div>
          </div>
        </div>
      </div>

      {/* floating cards */}
      <div className="absolute -left-16 top-28 hidden w-48 rotate-[-6deg] rounded-2xl border border-foreground/5 bg-white/90 p-3 shadow-xl backdrop-blur sm:block">
        <div className="flex items-center gap-2">
          <Avatar person={people[0]} size="h-8 w-8" ring={false} />
          <p className="text-[11px] leading-snug">
            <span className="font-semibold">Maya</span> loved your post
          </p>
        </div>
      </div>

      <div className="absolute -right-14 bottom-24 hidden w-44 rotate-[5deg] rounded-2xl bg-foreground p-3 text-background shadow-xl sm:block">
        <p className="text-[10px] uppercase tracking-wider text-background/50">Circle</p>
        <p className="mt-0.5 text-sm font-semibold">Sunday Hikers</p>
        <div className="mt-2 flex items-center justify-between">
          <div className="flex -space-x-2">
            {people.slice(0, 3).map((p) => (
              <span key={p.initials} className={`h-5 w-5 rounded-full bg-gradient-to-br ${p.gradient} ring-2 ring-foreground`} />
            ))}
          </div>
          <span className="flex items-center gap-1 text-[10px] text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> 12 online
          </span>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="grain pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 pb-24 pt-16 lg:grid-cols-[1.1fr_1fr] lg:pt-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-white px-3 py-1 text-xs font-medium text-foreground/70">
            <span className="rounded-full bg-ember px-1.5 py-0.5 text-[10px] font-semibold text-white">New</span>
            Voice replies are here
          </span>

          <h1 className="mt-6 font-display text-6xl leading-[0.95] tracking-tight sm:text-7xl lg:text-[5.5rem]">
            Social media that
            <br />
            feels like <span className="italic text-ember">home.</span>
          </h1>

          <p className="mt-6 max-w-md text-lg leading-relaxed text-foreground/70">
            Hearth is a calmer place to share life with the people who matter. Small circles, real
            conversations, and a feed that actually ends.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ember px-6 font-medium text-white shadow-lg shadow-ember/30 transition-transform hover:-translate-y-0.5"
            >
              Start your circle
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                <path d="M3 8h10m0 0L9 4m4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              href="#features"
              className="inline-flex h-12 items-center justify-center rounded-full border border-foreground/15 bg-white px-6 font-medium transition-colors hover:bg-foreground/5"
            >
              See how it works
            </a>
          </div>

          <div className="mt-10 flex items-center gap-4">
            <div className="flex -space-x-2.5">
              {people.map((p) => (
                <Avatar key={p.initials} person={p} />
              ))}
            </div>
            <div className="text-sm leading-tight">
              <p className="font-semibold">120k+ people</p>
              <p className="text-foreground/60">already gathering on Hearth</p>
            </div>
          </div>
        </div>

        <PhoneMockup />
      </div>
    </section>
  );
}

function Marquee() {
  const names = ["The Weekly Loop", "Northfield", "Brightside", "Common Room", "Paper & Pine", "Kettle"];
  return (
    <section className="border-y border-foreground/5 bg-white/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-8 md:flex-row md:justify-between">
        <p className="text-xs font-medium uppercase tracking-widest text-foreground/40">As featured in</p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {names.map((n, i) => (
            <span
              key={n}
              className={`text-lg text-foreground/40 ${i % 2 === 0 ? "font-display italic text-xl" : "font-semibold tracking-tight"}`}
            >
              {n}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Icon({ d }: { d: string }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d={d} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-6 py-28">
      <div className="max-w-2xl">
        <p className="text-sm font-medium text-ember">Why Hearth</p>
        <h2 className="mt-3 font-display text-5xl leading-tight tracking-tight sm:text-6xl">
          Less broadcasting. <span className="italic">More belonging.</span>
        </h2>
        <p className="mt-4 text-lg text-foreground/70">
          We stripped out the noise and built everything around the people you&apos;d actually invite to dinner.
        </p>
      </div>

      <div className="mt-14 grid gap-4 md:grid-cols-6">
        {/* Circles - big card */}
        <div id="circles" className="relative overflow-hidden rounded-3xl bg-foreground p-8 text-background md:col-span-4">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-ember">
            <Icon d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-5a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
          </span>
          <h3 className="mt-6 text-2xl font-semibold tracking-tight">Circles, not followers</h3>
          <p className="mt-2 max-w-sm text-background/60">
            Create spaces for family, close friends, your run club. Everything you share stays inside the circle.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {["Family", "Sunday Hikers", "Book Club", "Roomies", "Design Crew"].map((c, i) => (
              <span
                key={c}
                className={`rounded-full px-4 py-1.5 text-sm ${i === 1 ? "bg-ember text-white" : "bg-white/10 text-background/80"}`}
              >
                {c}
              </span>
            ))}
          </div>
          <div className="pointer-events-none absolute -bottom-24 -right-16 h-64 w-64 rounded-full border-[28px] border-white/5" />
          <div className="pointer-events-none absolute -bottom-10 right-10 h-32 w-32 rounded-full border-[18px] border-ember/20" />
        </div>

        {/* Slow feed */}
        <div className="rounded-3xl bg-ember-soft p-8 md:col-span-2">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-ember">
            <Icon d="M12 6v6l4 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
          </span>
          <h3 className="mt-6 text-2xl font-semibold tracking-tight">A feed that ends</h3>
          <p className="mt-2 text-foreground/70">
            Catch up, then you&apos;re done. No infinite scroll, no algorithmic rabbit holes.
          </p>
          <div className="mt-6 rounded-2xl bg-white p-4 text-center">
            <p className="font-display text-3xl italic">You&apos;re all caught up</p>
            <p className="mt-1 text-xs text-foreground/50">Go outside. We&apos;ll be here.</p>
          </div>
        </div>

        {/* Voice */}
        <div className="rounded-3xl bg-sky p-8 md:col-span-2">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-indigo-500">
            <Icon d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Zm7 9a7 7 0 0 1-14 0m7 7v2" />
          </span>
          <h3 className="mt-6 text-2xl font-semibold tracking-tight">Voice replies</h3>
          <p className="mt-2 text-foreground/70">Sometimes a laugh says more than a comment ever could.</p>
          <div className="mt-6 flex h-12 items-center gap-[4px] rounded-2xl bg-white px-4">
            {[4, 8, 14, 9, 18, 12, 6, 15, 20, 11, 7, 13, 17, 9, 5, 10, 14, 8].map((h, i) => (
              <span key={i} className="w-1 rounded-full bg-indigo-400" style={{ height: h }} />
            ))}
          </div>
        </div>

        {/* Privacy */}
        <div className="rounded-3xl border border-foreground/10 bg-white p-8 md:col-span-2">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-moss">
            <Icon d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Zm-3 9 2 2 4-4" />
          </span>
          <h3 className="mt-6 text-2xl font-semibold tracking-tight">Private by default</h3>
          <p className="mt-2 text-foreground/70">
            No ads, no data brokers. Your moments aren&apos;t a product.
          </p>
        </div>

        {/* Memories */}
        <div className="rounded-3xl border border-foreground/10 bg-white p-8 md:col-span-2">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
            <Icon d="M4 5h16v14H4zM4 15l4-4 4 4 3-3 5 5" />
          </span>
          <h3 className="mt-6 text-2xl font-semibold tracking-tight">Shared memories</h3>
          <p className="mt-2 text-foreground/70">
            Albums everyone in the circle can add to. Trips, birthdays, the whole year.
          </p>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    { value: "120k+", label: "people on Hearth" },
    { value: "18k", label: "circles created" },
    { value: "0", label: "ads, ever" },
    { value: "4.9★", label: "average rating" },
  ];
  return (
    <section className="mx-auto max-w-6xl px-6">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-foreground/10 bg-foreground/10 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-background p-8 text-center">
            <p className="font-display text-5xl tracking-tight">{s.value}</p>
            <p className="mt-1 text-sm text-foreground/60">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  const quotes = [
    {
      quote: "It's the only app my whole family actually uses. Grandma posts more than I do now.",
      name: "Maya A.",
      role: "Family circle, 14 members",
      person: people[0],
    },
    {
      quote: "I deleted three apps after joining. Hearth gave me back the part of social media I liked.",
      name: "Jun K.",
      role: "Book Club organizer",
      person: people[1],
    },
    {
      quote: "Our hiking group used to live in a messy group chat. Now we've got a home.",
      name: "Lola O.",
      role: "Sunday Hikers",
      person: people[2],
    },
  ];
  return (
    <section id="stories" className="mx-auto max-w-6xl px-6 py-28">
      <h2 className="text-center font-display text-5xl tracking-tight sm:text-6xl">
        Loved by <span className="italic text-ember">real</span> people
      </h2>
      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {quotes.map((q, i) => (
          <figure
            key={q.name}
            className={`flex flex-col justify-between rounded-3xl p-8 ${i === 1 ? "bg-foreground text-background md:-translate-y-4" : "border border-foreground/10 bg-white"}`}
          >
            <blockquote className="font-display text-2xl leading-snug">&ldquo;{q.quote}&rdquo;</blockquote>
            <figcaption className="mt-8 flex items-center gap-3">
              <Avatar person={q.person} size="h-10 w-10" ring={false} />
              <div className="leading-tight">
                <p className="text-sm font-semibold">{q.name}</p>
                <p className={`text-xs ${i === 1 ? "text-background/50" : "text-foreground/50"}`}>{q.role}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-24">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-ember px-8 py-20 text-center text-white">
        <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-amber-300/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-10 h-80 w-80 rounded-full bg-rose-500/50 blur-3xl" />
        <div className="relative">
          <h2 className="mx-auto max-w-2xl font-display text-5xl leading-tight tracking-tight sm:text-7xl">
            Pull up a chair. <span className="italic">Your people are waiting.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-md text-white/80">Free forever for circles up to 50. Available on iOS, Android and the web.</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="#" className="inline-flex h-14 items-center gap-3 rounded-2xl bg-foreground px-6 text-left text-white">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.3 1.2 9.7.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.5-1-2.5-3.8ZM14 5.4c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1 .1 2.1-.6 2.8-1.4Z" />
              </svg>
              <span className="leading-tight">
                <span className="block text-[10px] text-white/60">Download on the</span>
                <span className="block text-sm font-semibold">App Store</span>
              </span>
            </a>
            <a href="#" className="inline-flex h-14 items-center gap-3 rounded-2xl bg-foreground px-6 text-left text-white">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M4 2.5v19a1 1 0 0 0 1.5.9L21 12.9a1 1 0 0 0 0-1.8L5.5 1.6A1 1 0 0 0 4 2.5Z" />
              </svg>
              <span className="leading-tight">
                <span className="block text-[10px] text-white/60">Get it on</span>
                <span className="block text-sm font-semibold">Google Play</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const cols = [
    { title: "Product", links: ["Features", "Circles", "Pricing", "Download"] },
    { title: "Company", links: ["About", "Careers", "Press", "Blog"] },
    { title: "Support", links: ["Help center", "Safety", "Privacy", "Terms"] },
  ];
  return (
    <footer className="border-t border-foreground/10">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.5fr_repeat(3,1fr)]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-foreground/60">
            A warmer corner of the internet for the people you love.
          </p>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <p className="text-sm font-semibold">{c.title}</p>
            <ul className="mt-4 space-y-2.5 text-sm text-foreground/60">
              {c.links.map((l) => (
                <li key={l}>
                  <a href="#" className="transition-colors hover:text-foreground">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 border-t border-foreground/5 px-6 py-6 text-xs text-foreground/50 sm:flex-row">
        <p>© 2026 Hearth Social, Inc.</p>
        <p>Made with care, not algorithms.</p>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <Marquee />
        <Features />
        <Stats />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
