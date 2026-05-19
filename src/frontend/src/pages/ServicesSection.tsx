import { Circle, MessageSquare, Pen, RefreshCw, Zap } from "lucide-react";

const services = [
  {
    icon: Pen,
    title: "Custom Tattoo",
    desc: "Fully original designs crafted to your vision. From concept sketch to final ink — we create bespoke pieces that tell your unique story.",
    price: "From ₹3,000",
    accent: "#FF0033",
  },
  {
    icon: RefreshCw,
    title: "Cover Up Tattoo",
    desc: "Transform old or unwanted ink into a stunning new piece. Our artists are experts at creative cover-up compositions.",
    price: "From ₹4,000",
    accent: "#00A3FF",
  },
  {
    icon: Circle,
    title: "Piercing",
    desc: "Professional body piercing with medical-grade jewelry. Ear, nose, septum, and more — all done with precision and sterile equipment.",
    price: "From ₹800",
    accent: "#FF0033",
  },
  {
    icon: MessageSquare,
    title: "Consultation",
    desc: "Sit down with our master artists to discuss your idea. We'll sketch concepts, plan placement, and bring your vision to life.",
    price: "Free",
    accent: "#00A3FF",
  },
  {
    icon: Zap,
    title: "Tattoo Removal",
    desc: "State-of-the-art laser removal for complete clearance or lightening for cover-ups. Safe, effective, and professionally managed.",
    price: "From ₹2,500",
    accent: "#FF0033",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      data-ocid="services.section"
      style={{ background: "oklch(0.13 0 0)" }}
      className="py-24 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p
            className="text-xs tracking-[0.5em] uppercase mb-4"
            style={{ color: "#FF0033" }}
          >
            What We Offer
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-black uppercase mb-4">
            Our Services
          </h2>
          <div className="section-divider-blue" />
        </div>

        {/* Services grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          data-ocid="services.list"
        >
          {services.map((service, i) => (
            <div
              key={service.title}
              data-ocid={`services.item.${i + 1}`}
              className="glass-card p-6 rounded-sm group hover:border-opacity-60 transition-all duration-300 cursor-default"
              style={{
                border: `1px solid rgba(${service.accent === "#FF0033" ? "255,0,51" : "0,163,255"},0.18)`,
              }}
            >
              {/* Icon */}
              <div
                className="w-12 h-12 rounded-sm flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                style={{
                  background: `rgba(${service.accent === "#FF0033" ? "255,0,51" : "0,163,255"},0.1)`,
                  border: `1px solid rgba(${service.accent === "#FF0033" ? "255,0,51" : "0,163,255"},0.3)`,
                }}
              >
                <service.icon
                  className="w-5 h-5"
                  style={{ color: service.accent }}
                  aria-hidden="true"
                />
              </div>

              <h3 className="font-display text-xl font-bold mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                {service.desc}
              </p>
              <p
                className="text-sm font-bold tracking-wider"
                style={{ color: service.accent }}
              >
                {service.price}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
