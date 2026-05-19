export default function HeroSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      data-ocid="hero.section"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Hero background image */}
      <div className="absolute inset-0">
        <img
          src="/assets/generated/hero-tattoo-studio.dim_1920x1080.jpg"
          alt="Premium tattoo studio dark cinematic interior"
          className="w-full h-full object-cover object-center"
        />
        {/* Layered overlays */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(10,10,10,0.6) 0%, rgba(10,10,10,0.3) 40%, rgba(10,10,10,0.85) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 20% 50%, rgba(255,0,51,0.12) 0%, transparent 60%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 80% 50%, rgba(0,163,255,0.08) 0%, transparent 60%)",
          }}
        />
      </div>

      {/* Decorative neon lines */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(255,0,51,0.5), transparent)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 md:px-8 max-w-5xl mx-auto">
        {/* Pre-heading */}
        <p
          className="text-xs tracking-[0.5em] uppercase mb-6 animate-fade-in"
          style={{ color: "#00A3FF", animationDelay: "0.2s", opacity: 0 }}
        >
          Premium Tattoo Studio — Est. 2015
        </p>

        {/* Main heading */}
        <h1
          className="font-display font-black text-6xl md:text-8xl lg:text-9xl leading-none mb-6 animate-fade-in-up"
          style={{ animationDelay: "0.4s", opacity: 0 }}
        >
          <span className="text-foreground">Ink Your </span>
          <span className="neon-red-glow" style={{ color: "#FF0033" }}>
            Story.
          </span>
        </h1>

        {/* Subheading */}
        <p
          className="text-base md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up"
          style={{ animationDelay: "0.6s", opacity: 0 }}
        >
          Premium tattoo artistry &amp; custom designs masterfully crafted by
          award-winning artists. Every piece is a unique expression of your
          identity — inked in a sophisticated, dark ambiance.
        </p>

        {/* CTA buttons */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up"
          style={{ animationDelay: "0.8s", opacity: 0 }}
        >
          <button
            type="button"
            onClick={() => scrollTo("booking")}
            data-ocid="hero.book_button"
            className="neon-btn-solid-red px-8 py-4 text-sm rounded-sm w-full sm:w-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Book Appointment
          </button>
          <button
            type="button"
            onClick={() => scrollTo("gallery")}
            data-ocid="hero.gallery_button"
            className="neon-btn-blue px-8 py-4 text-sm rounded-sm w-full sm:w-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
          >
            View Portfolio
          </button>
        </div>

        {/* Stats row */}
        <div
          className="grid grid-cols-3 gap-8 max-w-sm mx-auto mt-16 animate-fade-in"
          style={{ animationDelay: "1.2s", opacity: 0 }}
        >
          {[
            { value: "500+", label: "Tattoos" },
            { value: "10+", label: "Years" },
            { value: "3", label: "Artists" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p
                className="font-display text-2xl font-black neon-red-glow"
                style={{ color: "#FF0033" }}
              >
                {stat.value}
              </p>
              <p className="text-xs tracking-widest uppercase text-muted-foreground mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float"
        aria-hidden="true"
      >
        <div
          className="w-px h-12"
          style={{
            background:
              "linear-gradient(to bottom, transparent, rgba(255,0,51,0.7))",
          }}
        />
        <div
          className="w-1.5 h-1.5 rounded-full"
          style={{ background: "#FF0033", boxShadow: "0 0 8px #FF0033" }}
        />
      </div>
    </section>
  );
}
