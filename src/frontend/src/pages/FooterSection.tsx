import { SiInstagram, SiWhatsapp } from "react-icons/si";

export default function FooterSection() {
  const year = new Date().getFullYear();
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")} `;

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      data-ocid="footer"
      style={{
        background: "oklch(0.099 0 0)",
        borderTop: "1px solid rgba(255,0,51,0.2)",
      }}
      className="py-12 md:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Top row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <svg
                viewBox="0 0 32 32"
                className="w-7 h-7"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M16 2L28 9V23L16 30L4 23V9Z"
                  stroke="#FF0033"
                  strokeWidth="1.5"
                  fill="none"
                />
                <path
                  d="M16 8L23 12V20L16 24L9 20V12Z"
                  stroke="#00A3FF"
                  strokeWidth="1"
                  fill="none"
                  opacity="0.7"
                />
                <circle cx="16" cy="16" r="3" fill="#FF0033" />
              </svg>
              <span
                className="font-display text-lg font-black tracking-widest uppercase neon-red-glow"
                style={{ color: "#FF0033" }}
              >
                INK STUDIO
              </span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-xs">
              World-class tattoo artistry in a sophisticated, dark ambiance.
              Every piece is an original — crafted with precision, passion, and
              permanence.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-4">
              Navigate
            </p>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4">
              {[
                "Gallery",
                "Artists",
                "Services",
                "About",
                "Testimonials",
                "Contact",
              ].map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() => scrollTo(item.toLowerCase())}
                    data-ocid={`footer.${item.toLowerCase()}.link`}
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded tracking-wider uppercase"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social + contact */}
          <div>
            <p className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-4">
              Connect
            </p>
            <div className="flex gap-3 mb-4">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="footer.instagram.link"
                aria-label="Instagram"
                className="w-10 h-10 rounded-sm flex items-center justify-center transition-all duration-200"
                style={{
                  border: "1px solid rgba(0,163,255,0.4)",
                  color: "#00A3FF",
                  background: "rgba(0,163,255,0.08)",
                }}
              >
                <SiInstagram className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="https://wa.me/918460107287"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="footer.whatsapp.link"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-sm flex items-center justify-center transition-all duration-200"
                style={{
                  border: "1px solid rgba(37,211,102,0.4)",
                  color: "#25D366",
                  background: "rgba(37,211,102,0.08)",
                }}
              >
                <SiWhatsapp className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
            <p className="text-xs text-muted-foreground">
              <a
                href="tel:+918460107287"
                data-ocid="footer.phone.link"
                className="hover:text-foreground transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
              >
                +91 84601 07287
              </a>
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              CG Road, Ahmedabad – 380009
            </p>
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            height: "1px",
            background:
              "linear-gradient(90deg, transparent, rgba(255,0,51,0.3), transparent)",
          }}
        />

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-6">
          <p className="text-xs text-muted-foreground">
            &copy; {year} INK STUDIO. All rights reserved.
          </p>
          <a
            href={caffeineUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="footer.caffeine.link"
            className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
          >
            Built with love using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
