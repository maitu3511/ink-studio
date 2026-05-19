import { Clock, MapPin, Phone } from "lucide-react";
import { SiInstagram, SiWhatsapp } from "react-icons/si";

const hours = [
  { day: "Monday – Friday", time: "11:00 AM – 9:00 PM" },
  { day: "Saturday", time: "10:00 AM – 10:00 PM" },
  { day: "Sunday", time: "11:00 AM – 7:00 PM" },
];

export default function ContactSection() {
  return (
    <section
      id="contact"
      data-ocid="contact.section"
      className="py-24 md:py-32 bg-background"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p
            className="text-xs tracking-[0.5em] uppercase mb-4"
            style={{ color: "#FF0033" }}
          >
            Find Us
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-black uppercase mb-4">
            Contact
          </h2>
          <div className="section-divider" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left: map embed */}
          <div
            className="rounded-sm overflow-hidden"
            style={{
              border: "1px solid rgba(0,163,255,0.25)",
              aspectRatio: "4/3",
            }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.9033859607785!2d72.5713999!3d23.0224999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e84576f5b8ecf%3A0x8b18b22a4e2ec83!2sAhmedabad%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              className="w-full h-full"
              style={{
                filter:
                  "invert(90%) hue-rotate(180deg) saturate(0.8) brightness(0.8)",
              }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="INK STUDIO Location"
              aria-label="Google Map showing INK STUDIO location in Ahmedabad"
            />
          </div>

          {/* Right: contact info */}
          <div className="flex flex-col gap-6">
            {/* Address */}
            <div
              className="glass-card p-6 rounded-sm flex gap-4"
              style={{ border: "1px solid rgba(255,0,51,0.2)" }}
            >
              <MapPin
                className="w-5 h-5 mt-0.5 flex-shrink-0"
                style={{ color: "#FF0033" }}
                aria-hidden="true"
              />
              <div>
                <p className="text-xs tracking-widest uppercase text-muted-foreground mb-1">
                  Studio Address
                </p>
                <p className="text-sm text-foreground leading-relaxed">
                  INK STUDIO, Shop No. 12, Premium Plaza,
                  <br />
                  CG Road, Navrangpura,
                  <br />
                  Ahmedabad – 380009, Gujarat
                </p>
              </div>
            </div>

            {/* Hours */}
            <div
              className="glass-card p-6 rounded-sm"
              style={{ border: "1px solid rgba(0,163,255,0.2)" }}
            >
              <div className="flex items-center gap-2 mb-4">
                <Clock
                  className="w-5 h-5"
                  style={{ color: "#00A3FF" }}
                  aria-hidden="true"
                />
                <p className="text-xs tracking-widest uppercase text-muted-foreground">
                  Studio Hours
                </p>
              </div>
              <ul className="flex flex-col gap-2">
                {hours.map((h) => (
                  <li key={h.day} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{h.day}</span>
                    <span className="text-foreground font-medium">
                      {h.time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Phone */}
            <div
              className="glass-card p-6 rounded-sm flex gap-4"
              style={{ border: "1px solid rgba(255,0,51,0.2)" }}
            >
              <Phone
                className="w-5 h-5 mt-0.5 flex-shrink-0"
                style={{ color: "#FF0033" }}
                aria-hidden="true"
              />
              <div>
                <p className="text-xs tracking-widest uppercase text-muted-foreground mb-1">
                  Call / WhatsApp
                </p>
                <a
                  href="tel:+918460107287"
                  data-ocid="contact.phone.link"
                  className="text-sm text-foreground hover:text-primary transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                >
                  +91 84601 07287
                </a>
              </div>
            </div>

            {/* Social */}
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="contact.instagram.link"
                aria-label="INK STUDIO on Instagram"
                className="flex items-center gap-2 neon-btn-blue px-5 py-3 text-xs rounded-sm flex-1 justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                <SiInstagram className="w-4 h-4" aria-hidden="true" />
                Instagram
              </a>
              <a
                href="https://wa.me/918460107287"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="contact.whatsapp.link"
                aria-label="INK STUDIO on WhatsApp"
                className="flex items-center gap-2 px-5 py-3 text-xs rounded-sm flex-1 justify-center transition-all duration-200 focus:outline-none focus-visible:ring-2 rounded-sm"
                style={{
                  border: "1px solid rgba(37,211,102,0.5)",
                  color: "#25D366",
                  background: "rgba(37,211,102,0.08)",
                }}
              >
                <SiWhatsapp className="w-4 h-4" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
