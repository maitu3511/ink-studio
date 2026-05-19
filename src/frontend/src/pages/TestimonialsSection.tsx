const testimonials = [
  {
    name: "Rahul Desai",
    handle: "@rahul_ink",
    rating: 5,
    text: "Karan did my full Japanese sleeve and I am absolutely speechless. The detail in the koi scales, the flow of the waves — it's a masterpiece. Best decision I ever made.",
    accent: "#FF0033",
  },
  {
    name: "Sneha Kapoor",
    handle: "@sneha.art",
    rating: 5,
    text: "Priya's fine line work on my forearm is unbelievably precise. She understood exactly what I wanted from our very first consultation. The studio vibe is premium and welcoming.",
    accent: "#00A3FF",
  },
  {
    name: "Vikram Nair",
    handle: "@vikram_tatted",
    rating: 5,
    text: "Got my cover-up done here after visiting 3 other studios. Arjun completely transformed what I had into an incredible traditional eagle piece. Truly world-class work.",
    accent: "#FF0033",
  },
  {
    name: "Aarav Singh",
    handle: "@aarav.official",
    rating: 5,
    text: "The cleanliness and professionalism here is unmatched. Single-use needles, gloves, sterile packaging — everything visible. I felt completely safe and the result is flawless.",
    accent: "#00A3FF",
  },
  {
    name: "Meera Joshi",
    handle: "@meeraink",
    rating: 5,
    text: "My watercolor floral rib piece healed beautifully. Priya guided me on aftercare perfectly. Three months later and the colors are still vibrant. INK STUDIO for life!",
    accent: "#FF0033",
  },
  {
    name: "Dev Malhotra",
    handle: "@dev_m",
    rating: 5,
    text: "Walked in for a consultation and walked out with a fully planned back piece. The artists here have vision. Can't wait to start my sessions — this is the real deal.",
    accent: "#00A3FF",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }, (_, i) => (
        <svg
          // biome-ignore lint/suspicious/noArrayIndexKey: static star rating, order never changes
          key={`star-${i}`}
          className="w-3.5 h-3.5"
          viewBox="0 0 24 24"
          fill="#FF0033"
          aria-hidden="true"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      data-ocid="testimonials.section"
      className="py-24 md:py-32 bg-background"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p
            className="text-xs tracking-[0.5em] uppercase mb-4"
            style={{ color: "#00A3FF" }}
          >
            Client Stories
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-black uppercase mb-4">
            Testimonials
          </h2>
          <div className="section-divider" />
        </div>

        {/* Testimonials grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          data-ocid="testimonials.list"
        >
          {testimonials.map((t, i) => (
            <blockquote
              key={t.handle}
              data-ocid={`testimonials.item.${i + 1}`}
              className="glass-card p-6 rounded-sm flex flex-col gap-4 transition-all duration-300"
              style={{
                border: `1px solid rgba(${t.accent === "#FF0033" ? "255,0,51" : "0,163,255"},0.15)`,
              }}
            >
              {/* Top row */}
              <div className="flex items-center justify-between">
                <StarRating count={t.rating} />
                {/* Instagram icon */}
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 text-muted-foreground"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </div>
              {/* Text */}
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                "{t.text}"
              </p>
              {/* Author */}
              <div className="flex items-center gap-3 pt-2 border-t border-border">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold font-display"
                  style={{
                    background: `linear-gradient(135deg, rgba(${t.accent === "#FF0033" ? "255,0,51" : "0,163,255"},0.3), rgba(${t.accent === "#FF0033" ? "255,0,51" : "0,163,255"},0.1))`,
                    border: `1px solid rgba(${t.accent === "#FF0033" ? "255,0,51" : "0,163,255"},0.4)`,
                    color: t.accent,
                  }}
                  aria-hidden="true"
                >
                  {t.name[0]}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {t.name}
                  </p>
                  <p className="text-xs text-muted-foreground">{t.handle}</p>
                </div>
              </div>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
