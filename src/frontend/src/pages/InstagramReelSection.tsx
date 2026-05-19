const reels = [
  {
    id: 1,
    views: "142K",
    likes: "8.4K",
    caption: "Japanese sleeve — 40hrs of pure artistry",
    accent: "#FF0033",
  },
  {
    id: 2,
    views: "98K",
    likes: "5.2K",
    caption: "Fine line botanical — healing timelapse",
    accent: "#00A3FF",
  },
  {
    id: 3,
    views: "210K",
    likes: "13.1K",
    caption: "Neo-trad phoenix back piece reveal",
    accent: "#FF0033",
  },
  {
    id: 4,
    views: "76K",
    likes: "4.9K",
    caption: "Minimal script — wrist placement",
    accent: "#00A3FF",
  },
  {
    id: 5,
    views: "185K",
    likes: "11.7K",
    caption: "Cover-up transformation — before & after",
    accent: "#FF0033",
  },
  {
    id: 6,
    views: "63K",
    likes: "3.8K",
    caption: "Portrait realism — ink session POV",
    accent: "#00A3FF",
  },
];

function PlayIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-10 h-10"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M8 5.14v14l11-7-11-7z" />
    </svg>
  );
}

function EyeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-3.5 h-3.5"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zm0 12.5a5 5 0 110-10 5 5 0 010 10zm0-8a3 3 0 100 6 3 3 0 000-6z" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-3.5 h-3.5"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-5 h-5"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

export default function InstagramReelSection() {
  return (
    <section
      id="reels"
      data-ocid="reels.section"
      className="py-24 md:py-32 bg-card"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p
            className="text-xs tracking-[0.5em] uppercase mb-4"
            style={{ color: "#FF0033" }}
          >
            Social Media
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-black uppercase mb-4">
            Follow Our Story
          </h2>
          <div className="section-divider" />
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="reels.instagram_link"
            className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 rounded-sm text-sm font-semibold transition-all duration-300 hover:scale-105"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,0,51,0.15), rgba(0,163,255,0.15))",
              border: "1px solid rgba(255,0,51,0.4)",
              color: "#FF0033",
              boxShadow: "0 0 12px rgba(255,0,51,0.2)",
            }}
          >
            <InstagramIcon />
            @inkstudio.official
          </a>
        </div>

        {/* Reels grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
          data-ocid="reels.list"
        >
          {reels.map((reel, i) => (
            <a
              key={reel.id}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid={`reels.item.${i + 1}`}
              className="group relative aspect-[9/16] rounded-sm overflow-hidden block cursor-pointer transition-transform duration-300 hover:scale-[1.03]"
              aria-label={`View reel: ${reel.caption}`}
              style={{
                border: `1px solid rgba(${
                  reel.accent === "#FF0033" ? "255,0,51" : "0,163,255"
                },0.25)`,
                boxShadow: `0 0 0 0 rgba(${
                  reel.accent === "#FF0033" ? "255,0,51" : "0,163,255"
                },0)`,
                transition:
                  "transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease",
              }}
              onMouseEnter={(e) => {
                const isRed = reel.accent === "#FF0033";
                (e.currentTarget as HTMLElement).style.boxShadow =
                  `0 0 24px rgba(${isRed ? "255,0,51" : "0,163,255"},0.45)`;
                (e.currentTarget as HTMLElement).style.borderColor = `rgba(${
                  isRed ? "255,0,51" : "0,163,255"
                },0.7)`;
              }}
              onMouseLeave={(e) => {
                const isRed = reel.accent === "#FF0033";
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 0 0 0 transparent";
                (e.currentTarget as HTMLElement).style.borderColor = `rgba(${
                  isRed ? "255,0,51" : "0,163,255"
                },0.25)`;
              }}
            >
              {/* Background gradient (simulated video frame) */}
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(160deg,
                    rgba(${reel.accent === "#FF0033" ? "255,0,51" : "0,163,255"},0.12) 0%,
                    rgba(10,10,14,0.9) 40%,
                    rgba(5,5,8,1) 100%)`,
                }}
              />
              {/* Noise texture overlay */}
              <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
                }}
              />

              {/* Reel number top-left */}
              <div className="absolute top-3 left-3 flex items-center gap-1.5">
                <span
                  className="text-xs font-mono font-bold tracking-widest"
                  style={{ color: reel.accent }}
                >
                  #{String(reel.id).padStart(2, "0")}
                </span>
              </div>

              {/* Instagram icon top-right */}
              <div
                className="absolute top-3 right-3"
                style={{ color: reel.accent, opacity: 0.7 }}
              >
                <InstagramIcon />
              </div>

              {/* Play button center */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                  style={{
                    background: `rgba(${
                      reel.accent === "#FF0033" ? "255,0,51" : "0,163,255"
                    },0.2)`,
                    border: `1.5px solid rgba(${
                      reel.accent === "#FF0033" ? "255,0,51" : "0,163,255"
                    },0.6)`,
                    backdropFilter: "blur(8px)",
                    color: reel.accent,
                    boxShadow: `0 0 20px rgba(${
                      reel.accent === "#FF0033" ? "255,0,51" : "0,163,255"
                    },0.35)`,
                  }}
                >
                  <PlayIcon />
                </div>
              </div>

              {/* Bottom info overlay */}
              <div
                className="absolute bottom-0 left-0 right-0 p-4"
                style={{
                  background:
                    "linear-gradient(to top, rgba(5,5,8,0.92) 0%, transparent 100%)",
                }}
              >
                <p className="text-xs text-foreground font-semibold mb-2 line-clamp-2 leading-snug">
                  {reel.caption}
                </p>
                <div className="flex items-center gap-4">
                  <span
                    className="flex items-center gap-1 text-xs"
                    style={{ color: reel.accent }}
                  >
                    <EyeIcon />
                    {reel.views}
                  </span>
                  <span
                    className="flex items-center gap-1 text-xs"
                    style={{ color: reel.accent }}
                  >
                    <HeartIcon />
                    {reel.likes}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* CTA row */}
        <div className="text-center mt-12">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="reels.follow_button"
            className="inline-flex items-center gap-2.5 px-8 py-3.5 font-display font-bold uppercase tracking-wider text-sm transition-all duration-300 hover:scale-105 rounded-sm"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,0,51,0.12), rgba(0,163,255,0.12))",
              border: "1px solid rgba(0,163,255,0.5)",
              color: "#00A3FF",
              boxShadow: "0 0 20px rgba(0,163,255,0.2)",
            }}
          >
            <InstagramIcon />
            Follow @inkstudio.official
          </a>
        </div>
      </div>
    </section>
  );
}
