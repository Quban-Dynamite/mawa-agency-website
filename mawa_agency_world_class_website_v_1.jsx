import React from "react";
import { motion, useAnimationControls } from "framer-motion";
import { ArrowRight, Calendar, PhoneCall, ExternalLink, Star, Quote, Check, Sparkles } from "lucide-react";

// ======= THEME =======
// Brand palette (adjust as needed)
const COLORS = {
  bg: "#07131b", // deep midnight
  panel: "#0d2030",
  cyan: "#06b6d4", // Mawa cyan
  cyanSoft: "#22d3ee",
  cyanDeep: "#0891b2",
  ink: "#e2f6fb",
  text: "#e6f1f5",
  muted: "#94a3b8",
  accent: "#7c3aed", // electric violet accent
};

// ======= UTILS =======
const Section = ({ id, children, className = "" }) => (
  <section id={id} className={`relative w-full ${className}`}>{children}</section>
);

const CTAButtons = ({ className = "" }) => (
  <div className={`flex flex-wrap items-center gap-3 ${className}`}>
    <a
      href="#book"
      className="group inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 ring-1 ring-cyan-400/40"
    >
      <Calendar className="w-5 h-5" />
      <span>Book a Call</span>
      <ArrowRight className="w-4 h-4 translate-x-0 group-hover:translate-x-0.5 transition" />
    </a>
    <a
      href="https://www.fiverr.com/" target="_blank" rel="noreferrer"
      className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500/30 ring-1 ring-emerald-400/40"
    >
      <ExternalLink className="w-5 h-5" />
      <span>Book via Fiverr</span>
    </a>
    <a
      href="https://www.upwork.com/" target="_blank" rel="noreferrer"
      className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-lime-500/20 text-lime-200 hover:bg-lime-500/30 ring-1 ring-lime-400/40"
    >
      <ExternalLink className="w-5 h-5" />
      <span>Book via Upwork</span>
    </a>
  </div>
);

// ======= ANIMATED CYAN GRIZZLY (SVG) =======
const AnimatedBear = () => {
  // Simple subtle motion for a friendly premium feel
  const controls = useAnimationControls();
  React.useEffect(() => {
    const loop = async () => {
      while (true) {
        await controls.start({ y: -6, transition: { duration: 1.6, ease: "easeInOut" } });
        await controls.start({ y: 0, transition: { duration: 1.6, ease: "easeInOut" } });
      }
    };
    loop();
  }, [controls]);

  return (
    <motion.div animate={controls} className="relative w-[340px] h-[300px]">
      <svg viewBox="0 0 400 360" className="absolute inset-0 drop-shadow-2xl">
        {/* Glow */}
        <defs>
          <radialGradient id="glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="fur" x1="0" x2="1">
            <stop offset="0%" stopColor={COLORS.cyan} />
            <stop offset="100%" stopColor={COLORS.cyanSoft} />
          </linearGradient>
        </defs>
        <ellipse cx="200" cy="310" rx="140" ry="28" fill="url(#glow)" />
        {/* Stylized grizzly silhouette */}
        <motion.g
          initial={{ filter: "drop-shadow(0 0 0 rgba(34,211,238,0))" }}
          animate={{ filter: [
            "drop-shadow(0 0 0 rgba(34,211,238,0))",
            "drop-shadow(0 0 14px rgba(34,211,238,0.6))",
            "drop-shadow(0 0 0 rgba(34,211,238,0))",
          ] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <path
            d="M60 190c10-50 40-90 120-100 40-25 80-22 110 8 16-4 32 3 40 20 18 6 30 18 34 36-4 18-12 30-28 36-7 32-28 52-64 60-28 14-58 18-90 10-42 10-78 6-106-16-18-14-26-32-16-54z"
            fill="url(#fur)"
            stroke="#0ea5b7"
            strokeWidth="3"
            opacity="0.95"
          />
          {/* Face marks */}
          <circle cx="210" cy="160" r="8" fill="#022c36" />
          <circle cx="250" cy="160" r="8" fill="#022c36" />
          <rect x="226" y="176" width="12" height="6" rx="3" fill="#022c36" />
          {/* Ears */}
          <circle cx="200" cy="120" r="16" fill={COLORS.cyanDeep} opacity="0.85" />
          <circle cx="280" cy="120" r="16" fill={COLORS.cyanDeep} opacity="0.85" />
        </motion.g>
      </svg>
      {/* confetti sparkles */}
      <motion.div
        className="absolute -top-6 -right-4"
        animate={{ rotate: [0, 10, -6, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      >
        <Sparkles className="w-8 h-8 text-cyan-300" />
      </motion.div>
    </motion.div>
  );
};

// ======= BEFORE/AFTER CARD =======
const BeforeAfterCard = ({ title, description, seed }) => {
  return (
    <div className="bg-white/5 rounded-2xl p-4 ring-1 ring-white/10 overflow-hidden">
      <h4 className="text-lg font-semibold text-white/90 mb-1">{title}</h4>
      <p className="text-sm text-white/60 mb-3">{description}</p>
      <div className="grid grid-cols-2 gap-3">
        {/* BEFORE: purposely degraded */}
        <figure className="relative aspect-[4/3] rounded-xl overflow-hidden ring-1 ring-white/10">
          <ArtGen seed={seed} degrade />
          <figcaption className="absolute left-2 top-2 text-xs px-2 py-1 rounded-full bg-red-500/20 text-red-200 ring-1 ring-red-400/30">Before</figcaption>
        </figure>
        {/* AFTER: crisp */}
        <figure className="relative aspect-[4/3] rounded-xl overflow-hidden ring-1 ring-white/10">
          <ArtGen seed={seed} />
          <figcaption className="absolute left-2 top-2 text-xs px-2 py-1 rounded-full bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400/30">After</figcaption>
        </figure>
      </div>
    </div>
  );
};

// ======= GENERATIVE ART PLACEHOLDER (SVG) =======
// Procedural graphics to stand-in for AI renders. Replace srcs with exported images at any time.
const ArtGen = ({ seed = 1, degrade = false }) => {
  const hue = (seed * 47) % 360;
  const gradA = `hsl(${hue}, 90%, ${degrade ? 22 : 55}%)`;
  const gradB = `hsl(${(hue + 40) % 360}, 80%, ${degrade ? 18 : 45}%)`;
  const gradC = `hsl(${(hue + 80) % 360}, 85%, ${degrade ? 16 : 60}%)`;
  const filter = degrade
    ? "grayscale(0.6) contrast(0.8) brightness(0.9) blur(2px) saturate(0.8)"
    : "contrast(1.15) brightness(1.05) saturate(1.25)";
  return (
    <div className="w-full h-full" style={{ filter }}>
      <svg viewBox="0 0 800 600" className="w-full h-full">
        <defs>
          <linearGradient id={`g${seed}`} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor={gradA} />
            <stop offset="100%" stopColor={gradB} />
          </linearGradient>
          <radialGradient id={`r${seed}`} cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor={gradC} stopOpacity=".7" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>
        <rect width="800" height="600" fill={`url(#g${seed})`} />
        <g opacity={degrade ? 0.6 : 0.9}>
          {Array.from({ length: 12 }).map((_, i) => (
            <circle key={i} cx={(i * 67) % 780} cy={(i * 97) % 560} r={40 + (i * seed) % 120} fill={`url(#r${seed})`} />
          ))}
        </g>
      </svg>
    </div>
  );
};

// ======= TESTIMONIAL CARD =======
const Testimonial = ({ quote, name, role }) => (
  <div className="rounded-2xl bg-white/5 ring-1 ring-white/10 p-6">
    <Quote className="w-8 h-8 text-cyan-300 mb-3" />
    <p className="text-white/90 leading-relaxed">“{quote}”</p>
    <div className="mt-4 text-sm text-white/70">— {name}, <span className="text-white/50">{role}</span></div>
    <div className="mt-3 flex gap-1">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="w-4 h-4 text-yellow-300" fill="currentColor" />
      ))}
    </div>
  </div>
);

// ======= SERVICE CARD =======
const ServiceCard = ({ title, desc, seed }) => (
  <div className="group rounded-2xl overflow-hidden ring-1 ring-white/10 bg-gradient-to-b from-white/5 to-white/0 hover:from-white/10">
    <div className="p-5 flex items-start justify-between">
      <div>
        <h4 className="text-base font-semibold text-white/90">{title}</h4>
        <p className="text-sm text-white/60 mt-1">{desc}</p>
      </div>
      <Sparkles className="w-5 h-5 text-cyan-300 opacity-80 group-hover:opacity-100" />
    </div>
    {/* one finish image per service */}
    <div className="aspect-[16/9]">
      <ArtGen seed={seed} />
    </div>
  </div>
);

// ======= CULTURE PILL =======
const CulturePill = ({ title, copy, icon }) => (
  <div className="rounded-2xl p-5 bg-white/5 ring-1 ring-white/10">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center ring-1 ring-cyan-400/40">
        {icon}
      </div>
      <h4 className="text-white font-semibold">{title}</h4>
    </div>
    <p className="text-white/70 text-sm mt-2">{copy}</p>
  </div>
);

// ======= DATA =======
const beforeAfterItems = [
  { title: "Brandmark Upgrade", description: "From rough sketch to iconic, scalable logo system.", seed: 2 },
  { title: "Landing Page Revamp", description: "From cluttered to conversion-first hero, copy, and CTA.", seed: 3 },
  { title: "YouTube Thumbnail", description: "From dull to scroll-stopping CTR magnet.", seed: 4 },
  { title: "Instagram Carousel", description: "From random posts to narrative-driven carousel flow.", seed: 5 },
  { title: "Product Visual", description: "From flat to premium light & depth with retouch.", seed: 6 },
  { title: "Email Promo", description: "From generic to personalized design with urgency cues.", seed: 7 },
];

const testimonials = [
  { quote: "Mawa rebuilt our funnel and doubled our booked calls in 30 days.", name: "Layla R.", role: "SaaS Founder" },
  { quote: "The creative quality is unreal. Every deliverable felt enterprise-grade.", name: "Jordan P.", role: "E‑com Director" },
  { quote: "Strategy + execution in one place. Easiest agency partnership yet.", name: "Mina K.", role: "VP Marketing" },
];

const servicesCatalog = [
  // Writing & Copywriting
  { title: "Market Research Report Writing", group: "Writing & Copywriting" },
  { title: "SEO Blog Post Writing", group: "Writing & Copywriting" },
  { title: "Press Release Writing", group: "Writing & Copywriting" },
  { title: "Website Copywriting", group: "Writing & Copywriting" },
  { title: "Ad Copywriting (Google, Meta, TikTok)", group: "Writing & Copywriting" },
  { title: "Email Newsletter Writing", group: "Writing & Copywriting" },
  { title: "Marketing Email Copywriting", group: "Writing & Copywriting" },
  { title: "Video Script Writing", group: "Writing & Copywriting" },
  { title: "Podcast Script Writing", group: "Writing & Copywriting" },
  { title: "Product Description Writing", group: "Writing & Copywriting" },
  { title: "Proofreading & Editing", group: "Writing & Copywriting" },
  { title: "Slogan & Tagline Writing", group: "Writing & Copywriting" },
  { title: "Brand Messaging Development", group: "Writing & Copywriting" },
  { title: "Pinterest Pin Design", group: "Design & Visual" },
  // Social Media & Marketing
  { title: "Social Media Content Calendar", group: "Social & Marketing" },
  { title: "Social Media Strategy", group: "Social & Marketing" },
  { title: "Caption Writing", group: "Social & Marketing" },
  { title: "Hashtag Research & Optimization", group: "Social & Marketing" },
  { title: "Engagement-Boosting Scripts", group: "Social & Marketing" },
  { title: "Content Repurposing", group: "Social & Marketing" },
  { title: "Content Ideation & Planning", group: "Social & Marketing" },
  // Design & Visual Content
  { title: "YouTube Thumbnail Design", group: "Design & Visual" },
  { title: "Social Post & Carousel Design", group: "Design & Visual" },
  { title: "Presentation Slide Design", group: "Design & Visual" },
  { title: "Image Editing & Retouching", group: "Design & Visual" },
  // Audio, Video & Production
  { title: "AI Voiceover & Narration", group: "Audio/Video" },
  { title: "Video Script Narration (AI Voice)", group: "Audio/Video" },
  { title: "Transcription Services", group: "Audio/Video" },
  { title: "Subtitles & Closed Captioning", group: "Audio/Video" },
  { title: "Podcast Show Notes Writing", group: "Audio/Video" },
  { title: "Podcast Episode Summaries", group: "Audio/Video" },
  // Career & Personal Branding
  { title: "Resume/CV Writing", group: "Career" },
  { title: "Cover Letter Writing", group: "Career" },
  // Website Creation
  { title: "Website Copywriting & UX Strategy", group: "Web Creation" },
  { title: "SEO-Optimized Website Content", group: "Web Creation" },
  { title: "Landing Page & Funnel Design", group: "Web Creation" },
  { title: "E‑commerce Store Setup", group: "Web Creation" },
  { title: "Webflow & No‑Code Site Builds", group: "Web Creation" },
  { title: "Conversion Optimization & CTA Strategy", group: "Web Creation" },
];

// group ordering for display aesthetics
const groupOrder = ["Writing & Copywriting", "Social & Marketing", "Design & Visual", "Audio/Video", "Career", "Web Creation"];

// ======= PAGE =======
export default function MawaAgencySite() {
  return (
    <div className="min-h-screen w-full bg-[radial-gradient(1200px_600px_at_70%_-100px,rgba(34,211,238,0.20),transparent),linear-gradient(180deg,#06121a,#06121a_40%,#051018_100%)] text-white">
      {/* NAV */}
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-[#06121a]/70">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/20 ring-1 ring-cyan-400/40 flex items-center justify-center">
              <div className="w-5 h-5 rounded-full bg-cyan-300" />
            </div>
            <span className="font-bold tracking-wide">MAWA AGENCY</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-white/80">
            <a href="#work" className="hover:text-white">Work</a>
            <a href="#services" className="hover:text-white">Services</a>
            <a href="#culture" className="hover:text-white">Culture</a>
            <a href="#about" className="hover:text-white">About</a>
          </nav>
          <a href="#book" className="inline-flex items-center gap-2 text-sm px-4 py-2 rounded-xl bg-cyan-500/20 ring-1 ring-cyan-400/40 text-cyan-300 hover:bg-cyan-500/30">
            <PhoneCall className="w-4 h-4" /> Book a Call
          </a>
        </div>
      </header>

      {/* HERO */}
      <Section id="home" className="pt-16">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-[1.1fr_0.9fr] items-center gap-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs text-white/70 mb-3">
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-white/5 ring-1 ring-white/10"><Sparkles className="w-3 h-3"/> World‑Class Creative</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black leading-tight">
              Peak digital assets & websites,
              <span className="text-cyan-300"> engineered for conversion.</span>
            </h1>
            <p className="mt-4 text-lg text-white/70 max-w-2xl">
              We’re Mawa Agency — the world’s best digital asset services creator. Strategy × design × production in one elite pipeline.
            </p>
            <div className="mt-6">
              <CTAButtons />
            </div>
            <div className="mt-6 text-sm text-white/50 flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-300"/> TOFU→MOFU→BOFU funnels • SEO • Paid Ads • CRO • Automation
            </div>
          </div>
          <div className="flex items-center justify-center">
            <AnimatedBear />
          </div>
        </div>
      </Section>

      {/* TESTIMONIALS + BEFORE/AFTER (compact, 4–6 items) */}
      <Section id="work" className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Testimonials column */}
            <div className="md:col-span-1 space-y-4">
              <h3 className="text-xl font-bold">Loved by growth teams</h3>
              {testimonials.map((t, i) => (
                <Testimonial key={i} {...t} />
              ))}
            </div>

            {/* Before/After compact grid */}
            <div className="md:col-span-2 grid sm:grid-cols-2 gap-5">
              {beforeAfterItems.slice(0, 6).map((item, i) => (
                <BeforeAfterCard key={i} {...item} />
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* SERVICES (artistic motion + one finish image per service) */}
      <Section id="services" className="py-6">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-end justify-between mb-6">
            <div>
              <h3 className="text-2xl md:text-3xl font-extrabold">Services engineered to win</h3>
              <p className="text-white/70 mt-1">A complete, integrated catalog — from research to revenue.</p>
            </div>
            <CTAButtons className="hidden md:flex" />
          </div>

          {groupOrder.map((group) => (
            <div key={group} className="mt-10">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-1.5 h-6 rounded bg-cyan-400"></div>
                <h4 className="text-lg font-semibold tracking-wide">{group}</h4>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {servicesCatalog
                  .filter((s) => s.group === group)
                  .map((s, i) => (
                    <motion.div
                      key={s.title}
                      initial={{ y: 16, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.5, delay: i * 0.05 }}
                      viewport={{ once: true }}
                    >
                      <ServiceCard title={s.title} desc="Premium execution + measurable results." seed={(i + 1) * (group.length % 7 + 2)} />
                    </motion.div>
                  ))}
              </div>
            </div>
          ))}

          {/* CTA repeat */}
          <div className="mt-10 md:hidden">
            <CTAButtons />
          </div>
        </div>
      </Section>

      {/* CULTURE */}
      <Section id="culture" className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-extrabold">Our Culture</h3>
              <p className="text-white/70 mt-2">We grow people, brands, and outcomes. Craft with care. Adapt fast. Radiate positivity.</p>
              <div className="grid sm:grid-cols-2 gap-4 mt-6">
                <CulturePill title="Growth" copy="Iterative testing, clear KPIs, and relentless improvement." icon={<ArrowRight className="w-5 h-5 text-cyan-300"/>} />
                <CulturePill title="Care" copy="We treat your brand like our own — quality over quick hacks." icon={<Check className="w-5 h-5 text-cyan-300"/>} />
                <CulturePill title="Change" copy="We embrace new tools & platforms to keep you ahead." icon={<Sparkles className="w-5 h-5 text-cyan-300"/>} />
                <CulturePill title="Positivity" copy="Great work is joyful — our teams and clients feel it." icon={<Star className="w-5 h-5 text-cyan-300"/>} />
              </div>
            </div>
            {/* Culture gallery (procedural visuals) */}
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden ring-1 ring-white/10"><ArtGen seed={42} /></div>
              <div className="aspect-square rounded-2xl overflow-hidden ring-1 ring-white/10"><ArtGen seed={21} /></div>
              <div className="aspect-square rounded-2xl overflow-hidden ring-1 ring-white/10 hidden sm:block"><ArtGen seed={63} /></div>
              <div className="aspect-[4/5] rounded-2xl overflow-hidden ring-1 ring-white/10"><ArtGen seed={35} /></div>
            </div>
          </div>
        </div>
      </Section>

      {/* ABOUT + MISSION */}
      <Section id="about" className="py-16">
        <div className="mx-auto max-w-5xl px-6 grid lg:grid-cols-2 gap-10">
          <div className="rounded-2xl p-6 bg-white/5 ring-1 ring-white/10">
            <h3 className="text-xl font-bold">About Mawa Agency</h3>
            <p className="text-white/70 mt-2 leading-relaxed">
              Mawa Agency is a full‑stack creative and growth studio. We craft premium digital assets
              — writing, design, video, and websites — fused with intelligent strategy. Our signature workflow
              (Discovery → Strategy Blueprint → World‑Class Creation → Optimization → Delivery) turns ideas into
              outcomes that book calls, drive revenue, and grow communities.
            </p>
          </div>
          <div className="rounded-2xl p-6 bg-white/5 ring-1 ring-white/10">
            <h3 className="text-xl font-bold">Our Mission</h3>
            <p className="text-white/70 mt-2 leading-relaxed">
              Build the best digital assets in the world — assets that are beautiful, on‑brand, and engineered
              for measurable impact. We serve with care, move with speed, and partner for the long term.
              Every project is designed to convert, delight, and compound results.
            </p>
          </div>
        </div>
      </Section>

      {/* BOOKING SECTION */}
      <Section id="book" className="py-16">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h3 className="text-2xl md:text-3xl font-extrabold">Ready to build something elite?</h3>
          <p className="text-white/70 mt-2">Grab a slot or book via your favorite platform.</p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <CTAButtons />
          </div>
          {/* Embed-ready: replace with your Calendly/OnceHub link or widget */}
          <div className="mt-8 rounded-2xl bg-white/5 ring-1 ring-white/10 p-4">
            <div className="text-white/70 text-sm">Embed your scheduler here (Calendly/Cal.com)</div>
            <div className="aspect-[16/9] rounded-xl bg-white/5 mt-3"></div>
          </div>
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="py-10 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-cyan-500/20 ring-1 ring-cyan-400/40 flex items-center justify-center">
              <div className="w-4 h-4 rounded-full bg-cyan-300" />
            </div>
            <div>
              <div className="font-semibold">Mawa Agency</div>
              <div className="text-xs text-white/50">Peak content. Real results.</div>
            </div>
          </div>
          <div className="text-sm text-white/60">
            <div className="flex gap-5 justify-center md:justify-end">
              <a href="#services" className="hover:text-white">Services</a>
              <a href="#work" className="hover:text-white">Work</a>
              <a href="#culture" className="hover:text-white">Culture</a>
              <a href="#about" className="hover:text-white">About</a>
              <a href="#book" className="hover:text-white">Book</a>
            </div>
            <div className="mt-4 text-center md:text-right text-xs">© {new Date().getFullYear()} Mawa Agency. All rights reserved.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
