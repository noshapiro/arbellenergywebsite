import { RevealWrapper } from "@/components/ui/RevealWrapper";

// Replace with your embed URL from Google Maps (Share → Embed a map)
const MAP_EMBED_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3377.0!2d34.872!3d32.184!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151d37ff6c0b7c1f%3A0x9e8e7c5d4b3a2f1e!2sDolev%20St%204%2C%20Ra'anana!5e0!3m2!1sen!2sil!4v1709280000000!5m2!1sen!2sil";
const DIRECTIONS_URL = "https://www.google.com/maps/dir//Dolev+St+4,+Ra'anana,+Israel";
const TITLE = "ARBELL ENERGY — MIXER CAMPUS RA'ANANA";

export function MapSection() {
  return (
    <section id="map" className="border-y border-[var(--border)] bg-white">
      <RevealWrapper>
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-5 md:px-12">
          <h2 className="text-[15px] font-bold uppercase tracking-wider text-ink2">
            {TITLE}
          </h2>
          <a
            href={DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[14px] font-semibold text-sun transition-colors hover:text-[var(--sun-dark)]"
          >
            Directions →
          </a>
        </div>
      </RevealWrapper>
      <div className="relative h-[400px] w-full overflow-hidden bg-bg2 md:h-[480px]">
        <iframe
          src={MAP_EMBED_SRC}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Arbell Energy — MIXER Campus Ra'anana"
          className="absolute inset-0"
        />
      </div>
    </section>
  );
}
