import { useState } from "react";

const WHATSAPP_NUMBER = "918460107287";

interface BookingForm {
  name: string;
  phone: string;
  idea: string;
  date: string;
  size: string;
  placement: string;
}

const initialForm: BookingForm = {
  name: "",
  phone: "",
  idea: "",
  date: "",
  size: "",
  placement: "",
};

export default function BookingSection() {
  const [form, setForm] = useState<BookingForm>(initialForm);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      "*New Tattoo Booking Request*",
      "",
      `👤 *Name:* ${form.name}`,
      `📞 *Phone:* ${form.phone}`,
      `🎨 *Tattoo Idea:* ${form.idea}`,
      `📅 *Preferred Date:* ${form.date}`,
      `📏 *Size:* ${form.size}`,
      `📍 *Placement:* ${form.placement}`,
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const inputClass =
    "w-full bg-transparent text-foreground text-sm py-3 px-4 rounded-sm outline-none transition-all duration-200 focus:ring-0 placeholder:text-muted-foreground";
  const inputWrap = (_accent: string) =>
    "rounded-sm border transition-colors duration-200 focus-within:border-opacity-80";

  return (
    <section
      id="booking"
      data-ocid="booking.section"
      style={{ background: "oklch(0.13 0 0)" }}
      className="py-24 md:py-32"
    >
      <div className="max-w-3xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p
            className="text-xs tracking-[0.5em] uppercase mb-4"
            style={{ color: "#FF0033" }}
          >
            Reserve Your Seat
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-black uppercase mb-4">
            Book Appointment
          </h2>
          <div className="section-divider-blue" />
          <p className="text-sm text-muted-foreground mt-6 max-w-lg mx-auto">
            Fill in your details and we'll instantly connect you with our studio
            on WhatsApp to confirm your session.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="glass-card rounded-sm p-6 md:p-10 flex flex-col gap-5"
          style={{ border: "1px solid rgba(255,0,51,0.2)" }}
        >
          {/* Name + Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="name"
                className="block text-xs tracking-widest uppercase text-muted-foreground mb-2"
              >
                Full Name
              </label>
              <div
                className={inputWrap("#FF0033")}
                style={{ border: "1px solid rgba(255,0,51,0.3)" }}
              >
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  data-ocid="booking.name.input"
                  className={inputClass}
                  style={{ background: "rgba(255,255,255,0.03)" }}
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="phone"
                className="block text-xs tracking-widest uppercase text-muted-foreground mb-2"
              >
                Phone Number
              </label>
              <div
                className={inputWrap("#00A3FF")}
                style={{ border: "1px solid rgba(0,163,255,0.3)" }}
              >
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  data-ocid="booking.phone.input"
                  className={inputClass}
                  style={{ background: "rgba(255,255,255,0.03)" }}
                />
              </div>
            </div>
          </div>

          {/* Tattoo idea */}
          <div>
            <label
              htmlFor="idea"
              className="block text-xs tracking-widest uppercase text-muted-foreground mb-2"
            >
              Tattoo Idea
            </label>
            <div
              style={{
                border: "1px solid rgba(255,0,51,0.3)",
                borderRadius: "2px",
              }}
            >
              <textarea
                id="idea"
                name="idea"
                required
                rows={3}
                value={form.idea}
                onChange={handleChange}
                placeholder="Describe your tattoo concept, style, reference images..."
                data-ocid="booking.idea.textarea"
                className={`${inputClass} resize-none`}
                style={{ background: "rgba(255,255,255,0.03)" }}
              />
            </div>
          </div>

          {/* Date + Size + Placement */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="date"
                className="block text-xs tracking-widest uppercase text-muted-foreground mb-2"
              >
                Preferred Date
              </label>
              <div
                style={{
                  border: "1px solid rgba(0,163,255,0.3)",
                  borderRadius: "2px",
                }}
              >
                <input
                  id="date"
                  name="date"
                  type="date"
                  required
                  value={form.date}
                  onChange={handleChange}
                  data-ocid="booking.date.input"
                  className={inputClass}
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    colorScheme: "dark",
                  }}
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="size"
                className="block text-xs tracking-widest uppercase text-muted-foreground mb-2"
              >
                Tattoo Size
              </label>
              <div
                style={{
                  border: "1px solid rgba(255,0,51,0.3)",
                  borderRadius: "2px",
                }}
              >
                <select
                  id="size"
                  name="size"
                  required
                  value={form.size}
                  onChange={handleChange}
                  data-ocid="booking.size.select"
                  className={inputClass}
                  style={{ background: "#141414", colorScheme: "dark" }}
                >
                  <option value="">Select size</option>
                  <option value="Small (under 5cm)">Small (under 5cm)</option>
                  <option value="Medium (5-15cm)">Medium (5–15cm)</option>
                  <option value="Large (15-30cm)">Large (15–30cm)</option>
                  <option value="Sleeve / Full piece">
                    Sleeve / Full piece
                  </option>
                </select>
              </div>
            </div>
            <div>
              <label
                htmlFor="placement"
                className="block text-xs tracking-widest uppercase text-muted-foreground mb-2"
              >
                Placement
              </label>
              <div
                style={{
                  border: "1px solid rgba(0,163,255,0.3)",
                  borderRadius: "2px",
                }}
              >
                <input
                  id="placement"
                  name="placement"
                  type="text"
                  required
                  value={form.placement}
                  onChange={handleChange}
                  placeholder="e.g. Forearm, Back"
                  data-ocid="booking.placement.input"
                  className={inputClass}
                  style={{ background: "rgba(255,255,255,0.03)" }}
                />
              </div>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            data-ocid="booking.submit_button"
            className="neon-btn-solid-red w-full py-4 text-sm rounded-sm mt-2 flex items-center justify-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5"
              fill="#fff"
              aria-hidden="true"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            Send Booking via WhatsApp
          </button>

          <p className="text-center text-xs text-muted-foreground">
            Submitting will open WhatsApp with your booking details pre-filled.
            We'll confirm within 2 hours.
          </p>
        </form>
      </div>
    </section>
  );
}
