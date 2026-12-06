import PageHero, { pageMeta } from "@/components/PageHero";

export const metadata = pageMeta(
  "Sustainability",
  "Sustainable practices across every step of the Arsyam supply chain — farm, process, export."
);

const PRACTICES = [
  {
    seed: "sustain-forest",
    title: "Shade-Grown Forest",
    desc: "We preserve the native tree canopy above every farm. Shade cooling protects the soil, habitats the local wildlife, and produces the sweetest cherries.",
  },
  {
    seed: "sustain-water",
    title: "Water Stewardship",
    desc: "Wet processing recirculates 90% of its water. The rest is treated before it returns to the river, keeping the watershed clean for everyone downstream.",
  },
  {
    seed: "sustain-farmer",
    title: "Living Wages",
    desc: "Growers are paid at or above the Fair Trade floor. We also fund cooperative education, health clinics, and school supplies for farm children.",
  },
  {
    seed: "sustain-carbon",
    title: "Carbon-Aware Export",
    desc: "We measure the footprint of every container and offset it with verified reforestation projects in Java and Sulawesi.",
  },
];

export default function SustainabilityPage() {
  return (
    <>
      <PageHero
        eyebrow="Sustainability"
        title="The Planet Comes First"
        subtitle="Practices that protect the soil, the water, and the people who depend on them."
        image="https://picsum.photos/seed/arsyam-sustain-hero/1920/700"
      />

      <section className="bg-cream py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="mb-14 text-center">
            <p className="section-divider-gold mb-3 text-[0.72rem] uppercase tracking-[0.35em] text-forest/80">
              How We Practice It
            </p>
            <h2 className="serif text-3xl font-bold text-forest">Four Pillars of Our Farm</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            {PRACTICES.map((p) => (
              <div key={p.seed} className="overflow-hidden rounded-lg border border-forest/10 bg-white shadow-sm">
                <img
                  src={`https://picsum.photos/seed/${p.seed}/700/360`}
                  alt={p.title}
                  className="h-48 w-full object-cover"
                  loading="lazy"
                />
                <div className="p-7">
                  <h3 className="serif text-xl font-bold text-forest">{p.title}</h3>
                  <p className="mt-3 text-[0.88rem] leading-relaxed text-text-mid">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-forest py-16">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <p className="serif text-2xl font-bold italic text-cream">
            &ldquo;We do not inherit the land from our ancestors — we borrow it from our children.&rdquo;
          </p>
          <p className="mt-4 text-[0.8rem] uppercase tracking-[0.25em] text-gold">
            PT Arsyam Nusantara Sejahtera
          </p>
        </div>
      </section>
    </>
  );
}
