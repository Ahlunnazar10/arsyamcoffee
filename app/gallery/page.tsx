import PageHero, { pageMeta } from "@/components/PageHero";

export const metadata = pageMeta(
  "Gallery",
  "A visual tour of Arsyam — farms, roasts, harvests, and the people who make it all."
);

const PHOTOS = Array.from({ length: 9 }, (_, i) => ({
  seed: `gallery-${i + 1}`,
  label: [
    "Plantation at Dawn",
    "Cherry Harvest",
    "Wet Mill Processing",
    "Drying Beds",
    "Cupping Session",
    "Highland Mist",
    "Roasting Batch",
    "Packaging Line",
    "Grower Portrait",
  ][i],
}));

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="The Journey in Pictures"
        subtitle="From seed to cup — every step, every hand, every season."
        image="https://picsum.photos/seed/arsyam-gallery-hero/1920/600"
      />

      <section className="bg-cream py-16">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PHOTOS.map((p, i) => (
              <figure
                key={p.seed}
                className={`group relative overflow-hidden rounded-lg ${
                  i % 3 === 1 ? "row-span-2" : ""
                }`}
              >
                <img
                  src={`https://picsum.photos/seed/${p.seed}/600/${i % 3 === 1 ? 800 : 400}`}
                  alt={p.label}
                  className="h-full min-h-[220px] w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest/90 to-transparent p-4 opacity-0 transition group-hover:opacity-100">
                  <span className="text-[0.82rem] font-semibold text-cream">{p.label}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
