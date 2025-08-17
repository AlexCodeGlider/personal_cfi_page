import React, { useEffect, useMemo, useState } from "react";

if (import.meta.hot) { console.log('[CFISite HMR active]', new Date().toLocaleTimeString()); }

// --- Color Palette ---
// Primary: sky-600, sky-700
// Accent: amber-500, amber-600
// Backgrounds: slate-50, white
// Text: slate-800
// Highlights: emerald-500, emerald-600

// ---- Helper utils ----
const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const load = (k, d) => {
  try {
    const v = JSON.parse(localStorage.getItem(k));
    return v ?? d;
  } catch {
    return d;
  }
};

// ---- Data (edit me) ----
const PROFILE = {
  name: "Alex Leda",
  tagline: "Certified Flight Instructor – Private, Instrument & Commercial",
  location: "Los Angeles, CA (VNY, WHP, LAX area)",
  phone: "+1 (555) 555‑0123",
  email: "fly@yourdomain.com",
  heroCTA: "Book an Intro Flight",
  about:
    "I help aspiring pilots build safe habits from day one. My lessons blend scenario‑based training, data‑driven debriefs, and clear milestones so you see progress every flight.",
  ratings: [
    "CFI (Airplane)",
    "Advanced Ground Instructor",
    "Commercial Pilot – Instrument Rated",
  ],
};

// --- UI bits ---
function Container({ children, className = "" }) {
  return (
    <div className={`max-w-6xl mx-auto px-4 ${className}`}>{children}</div>
  );
}

function Section({ id, title, subtitle, children, className = "" }) {
  return (
    <section id={id} className={`py-14 ${className}`}>
      <Container>
        {(title || subtitle) && (
          <header className="mb-8">
            {subtitle && (
              <p className="text-sm font-semibold uppercase tracking-wider text-sky-700">
                {subtitle}
              </p>
            )}
            {title && (
              <h2 className="mt-1 text-3xl sm:text-4xl font-bold text-slate-800">
                {title}
              </h2>
            )}
          </header>
        )}
        {children}
      </Container>
    </section>
  );
}

function Badge({ children, color = "emerald" }) {
  const colors = {
    emerald: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    sky: "bg-sky-50 text-sky-700 ring-sky-200",
    amber: "bg-amber-50 text-amber-700 ring-amber-200",
  };
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm ring-1 ${colors[color]}`}>
      {children}
    </span>
  );
}

function CTAButtons() {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      <a
        href="#contact"
        className="px-5 py-3 rounded-xl shadow hover:shadow-lg transition text-white bg-sky-600 hover:bg-sky-700"
      >
        {PROFILE.heroCTA}
      </a>
      <a
        href="#first-steps"
        className="px-5 py-3 rounded-xl shadow hover:shadow-md transition border border-sky-600 text-sky-700 hover:bg-sky-50"
      >
        Start Learning
      </a>
    </div>
  );
}

function Nav({ theme, toggleTheme }) {
  const links = [
    { href: "#top", label: "Home" },
    { href: "#first-steps", label: "First Steps" },
    { href: "#programs", label: "Programs" },
    { href: "#pricing", label: "Pricing" },
    { href: "#faq", label: "FAQ" },
    { href: "#contact", label: "Contact" },
  ];
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-white/80 border-b border-sky-100">
      <Container className="flex h-16 items-center justify-between">
        <a href="#top" className="flex items-center gap-2 font-semibold text-slate-800">
          <img src="/logo.svg" alt="Logo" className="h-8 w-8" />
          <span>{PROFILE.name}</span>
        </a>
        <div className="flex items-center gap-4">
          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-700">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-sky-700">
                {l.label}
              </a>
            ))}
          </nav>
          <button onClick={toggleTheme} className="rounded-lg border border-sky-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-sky-50">
            {theme === 'classic' ? 'Vibrant' : theme === 'vibrant' ? 'Dark' : 'Classic'} Theme
          </button>
          <a
            href="#contact"
            className="rounded-lg bg-sky-600 px-3 py-2 text-sm font-medium text-white hover:bg-sky-700"
          >
            Book
          </a>
        </div>
      </Container>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-sky-100 to-slate-50" />
      <Container className="pt-20 pb-12">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-sky-700 font-semibold">{PROFILE.tagline}</p>
            <h1 className="mt-3 text-4xl sm:text-5xl font-bold leading-tight tracking-tight text-slate-800">
              Take off on your pilot journey — with a CFI who treats safety like a habit, not a checkbox.
            </h1>
            <p className="mt-5 text-lg text-slate-700 max-w-prose">{PROFILE.about}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {PROFILE.ratings.map((r) => (
                <Badge key={r} color="sky">{r}</Badge>
              ))}
            </div>
            <CTAButtons />
            <p className="mt-4 text-sm text-slate-600">Based in {PROFILE.location}</p>
          </div>
          <div className="relative">
            <div className="group relative overflow-hidden rounded-2xl border border-sky-100 bg-slate-200/40 shadow-sm">
              <img
                src="/hero-aircraft.png"
                alt="A Piper soaring through the sky"
                loading="eager"
                fetchpriority="high"
                width="1200"
                height="675"
                className="h-full w-full object-cover object-center animate-hero-pan transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-sky-900/20 via-sky-700/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 backdrop-blur-sm bg-white/60">
                <p className="text-sm font-medium text-slate-800">Intro flights, pattern work & cross-country planning — building proficiency with purpose.</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function FirstSteps() {
  const steps = [
    {
      title: "Discovery Call (15 min)",
      desc: "We’ll talk goals, budget, timeline, and the best path to your certificate.",
    },
    {
      title: "Intro Flight (0.8–1.2 hr)",
      desc: "Get hands-on and learn the basics: controls, checklists, and a safe mindset.",
    },
    {
      title: "Training Plan",
      desc: "We’ll map out lessons, phases, milestones, and what to expect each week.",
    },
  ];
  return (
    <Section id="first-steps" title="Your First Steps" subtitle="Start here" className="bg-white">
      <div className="grid md:grid-cols-3 gap-6">
        {steps.map((s) => (
          <div key={s.title} className="rounded-2xl border border-sky-100 bg-slate-50 p-6">
            <h3 className="text-lg font-semibold text-slate-800">{s.title}</h3>
            <p className="mt-2 text-slate-700">{s.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Programs() {
  const items = [
    {
      title: "Private Pilot (PPL)",
      points: ["Scenario-based lessons", "Strong fundamentals", "Solo with confidence"],
    },
    {
      title: "Instrument Rating (IR)",
      points: ["Real-weather strategy", "Procedures that stick", "Approach discipline"],
    },
    {
      title: "Commercial Pilot",
      points: ["Precision maneuvers", "Checkride readiness", "Professional habits"],
    },
  ];
  return (
    <Section id="programs" title="Training Programs" subtitle="What I teach" className="bg-slate-50">
      <div className="grid md:grid-cols-3 gap-6">
        {items.map((it) => (
          <div key={it.title} className="rounded-2xl border border-sky-100 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-800">{it.title}</h3>
            <ul className="mt-3 space-y-2 text-slate-700">
              {it.points.map((p) => (
                <li key={p} className="flex items-start gap-2"><span className="mt-1 text-emerald-600">●</span>{p}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Pricing() {
  const opts = [
    {
      title: "Hourly Instruction",
      price: "$85/hr",
      desc: "In-aircraft or simulator; tailored to your phase.",
      highlight: false,
    },
    {
      title: "Intro Flight",
      price: "$180",
      desc: "Includes prebrief, 0.8–1.0 hr flight, debrief.",
      highlight: true,
    },
    {
      title: "Ground / Checkride Prep",
      price: "$65/hr",
      desc: "1:1 coaching, ACS-driven, with scenario practice.",
      highlight: false,
    },
  ];
  return (
    <Section id="pricing" title="Pricing" subtitle="Simple and transparent" className="bg-white">
      <div className="grid md:grid-cols-3 gap-6">
        {opts.map((o) => (
          <div
            key={o.title}
            className={`rounded-2xl border p-6 shadow-sm ${
              o.highlight
                ? "border-amber-300 bg-amber-50"
                : "border-sky-100 bg-slate-50"
            }`}
          >
            <h3 className="text-lg font-semibold text-slate-800">{o.title}</h3>
            <p className="mt-2 text-3xl font-bold text-slate-900">{o.price}</p>
            <p className="mt-2 text-slate-700">{o.desc}</p>
            <a
              href="#contact"
              className={`mt-4 inline-block rounded-lg px-4 py-2 font-medium ${
                o.highlight
                  ? "bg-amber-500 text-white hover:bg-amber-600"
                  : "bg-sky-600 text-white hover:bg-sky-700"
              }`}
            >
              Get Started
            </a>
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm text-slate-600">Aircraft rental rates are separate and vary by operator.</p>
    </Section>
  );
}

function Testimonials() {
  const quotes = [
    {
      name: "R. M.",
      text: "Alex keeps every lesson focused and fun. I soloed sooner than I expected and felt truly ready.",
    },
    {
      name: "S. T.",
      text: "The instrument training clicked once we made it scenario-based. My scan and procedures are solid now.",
    },
  ];
  return (
    <Section id="testimonials" title="Student Feedback" className="bg-slate-50">
      <div className="grid md:grid-cols-2 gap-6">
        {quotes.map((q, i) => (
          <figure key={i} className="rounded-2xl border border-sky-100 bg-white p-6 shadow-sm">
            <blockquote className="text-slate-800">“{q.text}”</blockquote>
            <figcaption className="mt-3 text-sm text-slate-600">— {q.name}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}

function FAQ() {
  const items = [
    {
      q: "How often should I fly?",
      a: "2–3 lessons per week helps you retain skills and progress efficiently.",
    },
    {
      q: "Do you provide the airplane?",
      a: "I instruct in club/school aircraft or your owned/rented aircraft at approved airports.",
    },
    {
      q: "How do I prep for the checkride?",
      a: "We track proficiency by ACS task with scenario-based reviews and mock orals.",
    },
  ];
  const [open, setOpen] = useState(load("faqOpen", 0));
  useEffect(() => save("faqOpen", open), [open]);
  return (
    <Section id="faq" title="Frequently Asked Questions" className="bg-white">
      <div className="divide-y divide-sky-100 rounded-2xl border border-sky-100 bg-slate-50">
        {items.map((it, idx) => (
          <details key={it.q} open={open === idx} onToggle={(e) => e.target.open && setOpen(idx)}>
            <summary className="list-none cursor-pointer select-none p-5 flex items-center justify-between hover:bg-white/50">
              <span className="font-medium text-slate-800">{it.q}</span>
              <span className={`ml-4 text-sky-700 ${open === idx ? "rotate-90" : ""}`}>›</span>
            </summary>
            <div className="px-5 pb-5 text-slate-700">{it.a}</div>
          </details>
        ))}
      </div>
    </Section>
  );
}

function Contact() {
  const [name, setName] = useState(load("contactName", ""));
  const [email, setEmail] = useState(load("contactEmail", ""));
  const [msg, setMsg] = useState(load("contactMsg", ""));
  useEffect(() => save("contactName", name), [name]);
  useEffect(() => save("contactEmail", email), [email]);
  useEffect(() => save("contactMsg", msg), [msg]);

  const mailto = useMemo(() => {
    const to = encodeURIComponent(PROFILE.email);
    const subject = encodeURIComponent("CFI Inquiry from " + (name || "Prospective Student"));
    const body = encodeURIComponent(`${msg}\n\nContact: ${name} <${email}>`);
    return `mailto:${to}?subject=${subject}&body=${body}`;
  }, [name, email, msg]);

  return (
    <Section id="contact" title="Contact" subtitle="Book your intro" className="bg-slate-50">
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="rounded-2xl border border-sky-100 bg-white p-6 shadow-sm">
          <div className="space-y-2 text-slate-700">
            <p><span className="font-medium text-slate-800">Email:</span> <a href={`mailto:${PROFILE.email}`} className="text-sky-700 hover:underline">{PROFILE.email}</a></p>
            <p><span className="font-medium text-slate-800">Phone:</span> <a href={`tel:${PROFILE.phone}`} className="text-sky-700 hover:underline">{PROFILE.phone}</a></p>
            <p><span className="font-medium text-slate-800">Base:</span> {PROFILE.location}</p>
          </div>
          <a
            href={mailto}
            className="mt-6 inline-block rounded-lg bg-sky-600 px-4 py-2 font-medium text-white hover:bg-sky-700"
          >
            Open Email Draft
          </a>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            window.location.href = mailto;
          }}
          className="rounded-2xl border border-sky-100 bg-white p-6 shadow-sm"
        >
          <div className="grid gap-4">
            <label className="grid gap-1">
              <span className="text-sm font-medium text-slate-700">Name</span>
              <input value={name} onChange={(e) => setName(e.target.value)} className="rounded-lg border border-sky-200 px-3 py-2 outline-none focus:ring-2 focus:ring-sky-200" placeholder="Your name" />
            </label>
            <label className="grid gap-1">
              <span className="text-sm font-medium text-slate-700">Email</span>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="rounded-lg border border-sky-200 px-3 py-2 outline-none focus:ring-2 focus:ring-sky-200" placeholder="you@example.com" />
            </label>
            <label className="grid gap-1">
              <span className="text-sm font-medium text-slate-700">Message</span>
              <textarea rows={5} value={msg} onChange={(e) => setMsg(e.target.value)} className="rounded-lg border border-sky-200 px-3 py-2 outline-none focus:ring-2 focus:ring-sky-200" placeholder="What would you like to work on?" />
            </label>
            <button className="mt-2 rounded-lg bg-emerald-600 px-4 py-2 font-medium text-white hover:bg-emerald-700" type="submit">Send</button>
          </div>
        </form>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-sky-100">
      <Container className="py-8 text-sm text-slate-600 flex flex-col md:flex-row gap-4 items-center justify-between">
        <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
        <nav className="flex items-center gap-4">
          <a href="#top" className="hover:text-sky-700">Top</a>
          <a href="#programs" className="hover:text-sky-700">Programs</a>
          <a href="#contact" className="hover:text-sky-700">Contact</a>
        </nav>
      </Container>
    </footer>
  );
}

export default function CFISite() {
  const [theme, setTheme] = useState(() => load('siteTheme', 'classic'));
  const toggleTheme = () => setTheme(t => {
    const order = ['classic', 'vibrant', 'dark'];
    const next = order[(order.indexOf(t) + 1) % order.length];
    save('siteTheme', next);
    return next;
  });
  useEffect(() => {
    document.title = `${PROFILE.name} | CFI`;
  }, []);

  return (
  <div className={`min-h-screen text-slate-800 ${theme === 'vibrant' ? 'theme-vibrant' : ''} ${theme === 'dark' ? 'theme-dark' : ''}`}>
      <Nav theme={theme} toggleTheme={toggleTheme} />
      <Hero />
      <FirstSteps />
      <Programs />
      <Pricing />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}
