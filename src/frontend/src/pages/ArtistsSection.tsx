import { SiInstagram } from "react-icons/si";

const artists = [
  {
    name: 'Karan "Dark" Sharma',
    specialty: "Japanese & Neo-Traditional",
    experience: "10 Years",
    bio: "Specialising in large-scale Japanese sleeve work and Neo-Traditional back pieces. Karan brings cinematic depth to every design — his brushwork is unmatched.",
    img: "/assets/generated/artist-male-1.dim_400x500.jpg",
    instagram: "https://www.instagram.com/",
    accent: "#FF0033",
  },
  {
    name: 'Priya "Ink" Mehra',
    specialty: "Realism & Fine Line",
    experience: "7 Years",
    bio: "A master of hyper-realistic portraits and delicate fine-line geometric work. Priya's needle precision transforms skin into living art.",
    img: "/assets/generated/artist-female-2.dim_400x500.jpg",
    instagram: "https://www.instagram.com/",
    accent: "#00A3FF",
  },
  {
    name: 'Arjun "Shadow" Patel',
    specialty: "Traditional & Watercolor",
    experience: "8 Years",
    bio: "Award-winning traditional Americana and experimental watercolor fusion. Arjun's bold compositions command attention from every angle.",
    img: "/assets/generated/artist-male-3.dim_400x500.jpg",
    instagram: "https://www.instagram.com/",
    accent: "#FF0033",
  },
];

export default function ArtistsSection() {
  return (
    <section
      id="artists"
      data-ocid="artists.section"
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
            The Crew
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-black uppercase mb-4">
            Master Artists
          </h2>
          <div className="section-divider-blue" />
        </div>

        {/* Artists grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          data-ocid="artists.list"
        >
          {artists.map((artist, i) => (
            <article
              key={artist.name}
              data-ocid={`artists.item.${i + 1}`}
              className="artist-card glass-card rounded-sm overflow-hidden transition-all duration-300 cursor-pointer group"
              style={{
                border: `1px solid rgba(${artist.accent === "#FF0033" ? "255,0,51" : "0,163,255"},0.2)`,
              }}
            >
              {/* Image */}
              <div
                className="relative overflow-hidden"
                style={{ aspectRatio: "4/5" }}
              >
                <img
                  src={artist.img}
                  alt={`${artist.name} - Tattoo Artist`}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                {/* Gradient overlay */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.3) 50%, transparent 100%)",
                  }}
                />
                {/* Experience badge */}
                <div
                  className="absolute top-4 right-4 px-3 py-1 rounded-sm text-xs font-semibold tracking-wider"
                  style={{
                    background: `rgba(${artist.accent === "#FF0033" ? "255,0,51" : "0,163,255"},0.2)`,
                    border: `1px solid ${artist.accent}`,
                    color: artist.accent,
                  }}
                >
                  {artist.experience}
                </div>
              </div>

              {/* Info */}
              <div className="p-5">
                <h3 className="font-display text-xl font-bold text-foreground mb-1">
                  {artist.name}
                </h3>
                <p
                  className="text-xs tracking-widest uppercase mb-3"
                  style={{ color: artist.accent }}
                >
                  {artist.specialty}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {artist.bio}
                </p>
                <a
                  href={artist.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid={`artists.instagram.${i + 1}`}
                  className="inline-flex items-center gap-2 text-xs tracking-wider transition-colors duration-200 hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                  style={{ color: artist.accent }}
                  aria-label={`Visit ${artist.name}'s Instagram`}
                >
                  <SiInstagram className="w-4 h-4" />
                  Follow on Instagram
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
