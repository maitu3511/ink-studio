const galleryItems = [
  {
    src: "/assets/generated/tattoo-back-dragon.dim_600x800.jpg",
    alt: "Full back dragon neo-traditional tattoo",
    label: "Back Piece",
    style: "Neo-Traditional",
    size: "large",
  },
  {
    src: "/assets/generated/tattoo-sleeve-japanese.dim_600x800.jpg",
    alt: "Japanese koi sleeve tattoo",
    label: "Full Sleeve",
    style: "Japanese",
    size: "medium",
  },
  {
    src: "/assets/generated/tattoo-minimal-geometric.dim_600x800.jpg",
    alt: "Minimalist geometric mandala tattoo",
    label: "Fine Line",
    style: "Minimalist",
    size: "medium",
  },
  {
    src: "https://images.unsplash.com/photo-1542903660-eedba2cda584?w=600&h=800&fit=crop&q=80",
    alt: "Black and grey realism wolf tattoo close-up",
    label: "Portrait",
    style: "Realistic",
    size: "medium",
  },
  {
    src: "/assets/generated/tattoo-traditional-eagle.dim_600x800.jpg",
    alt: "Traditional American eagle tattoo",
    label: "Shoulder Piece",
    style: "Traditional",
    size: "medium",
  },
  {
    src: "https://images.unsplash.com/photo-1604881991720-f91add269bed?w=600&h=800&fit=crop&q=80",
    alt: "Colorful watercolor butterfly tattoo artwork",
    label: "Rib Piece",
    style: "Watercolor",
    size: "medium",
  },
];

export default function GallerySection() {
  return (
    <section
      id="gallery"
      data-ocid="gallery.section"
      className="py-24 md:py-32 bg-background"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p
            className="text-xs tracking-[0.5em] uppercase mb-4"
            style={{ color: "#00A3FF" }}
          >
            Our Work
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-black uppercase mb-4">
            Featured Gallery
          </h2>
          <div className="section-divider" />
        </div>

        {/* Masonry-style grid */}
        <div
          className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4"
          data-ocid="gallery.list"
        >
          {galleryItems.map((item, i) => (
            <div
              key={item.src}
              data-ocid={`gallery.item.${i + 1}`}
              className={`gallery-item rounded-sm cursor-pointer ${
                i === 0 ? "row-span-2 col-span-1" : ""
              }`}
              style={{
                border:
                  i % 2 === 0
                    ? "1px solid rgba(255,0,51,0.25)"
                    : "1px solid rgba(0,163,255,0.25)",
                aspectRatio: i === 0 ? "3/4" : "3/4",
              }}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="gallery-overlay">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="font-display text-base font-bold text-foreground">
                    {item.label}
                  </p>
                  <p
                    className="text-xs tracking-widest uppercase"
                    style={{ color: i % 2 === 0 ? "#FF0033" : "#00A3FF" }}
                  >
                    {item.style}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View more CTA */}
        <div className="text-center mt-12">
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="gallery.instagram_link"
            className="neon-btn-blue inline-flex items-center gap-2 px-8 py-3 text-xs rounded-sm"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
            </svg>
            View Full Portfolio on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
