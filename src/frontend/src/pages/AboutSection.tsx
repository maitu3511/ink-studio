import { Award, Shield, Sparkles, Users } from "lucide-react";

const pillars = [
  {
    icon: Shield,
    title: "Sterilized Equipment",
    desc: "Every needle is single-use. Autoclaved tools, medical-grade hygiene protocols — your safety is our non-negotiable standard.",
    accent: "#FF0033",
  },
  {
    icon: Sparkles,
    title: "Creative Atmosphere",
    desc: "Our studio is a sanctuary for artistry. Curated aesthetics, private booths, and ambient design inspire both artist and client.",
    accent: "#00A3FF",
  },
  {
    icon: Users,
    title: "Custom Consultation",
    desc: "Every tattoo starts with a deep conversation. We craft designs unique to your story — never a flash piece, always an original.",
    accent: "#FF0033",
  },
  {
    icon: Award,
    title: "Award-Winning Work",
    desc: "Featured in national tattoo conventions and recognized for artistic excellence across Japanese, Realism, and Fine Line categories.",
    accent: "#00A3FF",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      data-ocid="about.section"
      className="py-24 md:py-32 bg-background relative overflow-hidden"
    >
      {/* Background accent */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-full opacity-5 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at right center, #FF0033 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: text content */}
          <div>
            <p
              className="text-xs tracking-[0.5em] uppercase mb-4"
              style={{ color: "#00A3FF" }}
            >
              Our Story
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-black uppercase mb-6 leading-tight">
              More Than Ink.
              <br />
              <span className="neon-red-glow" style={{ color: "#FF0033" }}>
                A Legacy.
              </span>
            </h2>
            <div
              className="w-12 h-px mb-8"
              style={{
                background: "linear-gradient(90deg, #FF0033, transparent)",
              }}
            />
            <p className="text-muted-foreground leading-relaxed mb-6">
              Founded in 2015, INK STUDIO was born from a singular vision: to
              elevate tattoo artistry to fine art. Set in a cinematic dark
              interior, our studio merges luxury aesthetics with the raw energy
              of ink culture.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              We believe every body tells a story worth telling beautifully. Our
              master artists collaborate closely with each client, transforming
              concepts into timeless compositions that move with your skin.
            </p>
            <button
              type="button"
              onClick={() =>
                document
                  .getElementById("booking")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              data-ocid="about.book_button"
              className="neon-btn-red px-8 py-3 text-xs rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Start Your Journey
            </button>
          </div>

          {/* Right: pillar cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillars.map((pillar, i) => (
              <div
                key={pillar.title}
                data-ocid={`about.pillar.${i + 1}`}
                className="glass-card p-5 rounded-sm transition-all duration-300"
                style={{
                  border: `1px solid rgba(${pillar.accent === "#FF0033" ? "255,0,51" : "0,163,255"},0.2)`,
                }}
              >
                <pillar.icon
                  className="w-6 h-6 mb-3"
                  style={{ color: pillar.accent }}
                  aria-hidden="true"
                />
                <h3 className="font-display text-sm font-bold mb-2">
                  {pillar.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
