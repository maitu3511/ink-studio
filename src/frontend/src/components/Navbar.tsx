import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Gallery", href: "#gallery" },
  { label: "Artists", href: "#artists" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Booking", href: "#booking" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    setIsMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header
        data-ocid="navbar"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled ? "glass-navbar" : "bg-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 md:px-8 h-16 md:h-18 flex items-center justify-between">
          {/* Logo */}
          <button
            type="button"
            onClick={() => scrollTo("#home")}
            data-ocid="navbar.logo"
            className="flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
            aria-label="INK STUDIO - Go to top"
          >
            {/* Logo mark */}
            <div className="relative w-8 h-8 flex-shrink-0">
              <svg
                viewBox="0 0 32 32"
                className="w-8 h-8"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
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
            </div>
            <span
              className="font-display text-xl font-black tracking-widest uppercase neon-red-glow hidden sm:block"
              style={{ color: "#FF0033" }}
            >
              INK STUDIO
            </span>
          </button>

          {/* Desktop nav links */}
          <ul className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <button
                  type="button"
                  onClick={() => scrollTo(link.href)}
                  data-ocid={`navbar.${link.label.toLowerCase()}.link`}
                  className="text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded px-1"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <button
            type="button"
            onClick={() => scrollTo("#booking")}
            data-ocid="navbar.book_button"
            className="hidden lg:block neon-btn-red px-5 py-2 text-xs rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Book Now
          </button>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            data-ocid="navbar.hamburger_button"
            aria-label={isMobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileOpen}
            className="lg:hidden p-2 text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
          >
            {isMobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </nav>
      </header>

      {/* Mobile drawer */}
      <div
        data-ocid="navbar.mobile_menu"
        className={`fixed inset-0 z-30 lg:hidden transition-opacity duration-300 ${
          isMobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-background/80 backdrop-blur-sm"
          onClick={() => setIsMobileOpen(false)}
          onKeyDown={(e) => e.key === "Enter" && setIsMobileOpen(false)}
          role="presentation"
        />
        {/* Panel */}
        <div
          className={`absolute top-0 right-0 w-72 h-full glass-card flex flex-col pt-20 pb-8 px-8 transition-transform duration-300 ${
            isMobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <nav>
            <ul className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.href)}
                    data-ocid={`navbar.mobile.${link.label.toLowerCase()}.link`}
                    className="w-full text-left py-3 text-sm tracking-widest uppercase text-muted-foreground hover:text-foreground border-b border-border transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <button
            type="button"
            onClick={() => scrollTo("#booking")}
            data-ocid="navbar.mobile.book_button"
            className="mt-8 neon-btn-solid-red px-6 py-3 text-xs rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Book Now
          </button>
        </div>
      </div>
    </>
  );
}
