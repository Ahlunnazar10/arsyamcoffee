import Link from "next/link";
import PageHero, { pageMeta } from "@/components/PageHero";

export const metadata = pageMeta(
  "Our Coffee",
  "Exceptional quality, diverse origins — Indonesian specialty green bean Arabica."
);

const PRODUCTS = [
  {
    seed: "coffee-washed-full",
    title: "Full Washed Arabica",
    origin: "North Sumatra",
    desc: "Clean cup with citrus brightness and a honeyed finish. Processed with meticulous care to highlight the terroir.",
    notes: ["Jasmine", "Green Apple", "Light Honey"],
  },
  {
    seed: "coffee-natural-full",
    title: "Natural Arabica",
    origin: "Java",
    desc: "Sun-dried whole cherries yield a rich, wine-like body with deep natural sweetness and dark fruit notes.",
    notes: ["Blackberry", "Cocoa", "Molasses"],
  },
  {
    seed: "coffee-semi-full",
    title: "Semi-Washed Arabica",
    origin: "Sulawesi",
    desc: "The gentlest process — a balanced cup that is smooth, complex, and easy to love on any day of the week.",
    notes: ["Tobacco Leaf", "Red Grapefruit", "Butterscotch"],
  },
  {
    seed: "coffee-geisha",
    title: "Geisha Reserve",
    origin: "Highlands, 1,500m+",
    desc: "Our rarest lot. Floral, tea-like, and unforgettable. Limited availability each season.",
    notes: ["Bergamot", "Papaya", "White Tea"],
    rare: true,
  },
];

const GRADES = [
  { label: "Specialty Score", value: "84+" },
  { label: "Farm Elevation", value: "1,200–1,700m" },
  { label: "Varietal", value: "100% Arabica" },
  { label: "Certified", value: "Traceable & Organic" },
];

export default function OurCoffeePage() {
  return (
    <>
      <PageHero
        eyebrow="Our Coffee"
        title="Exceptional Quality, Diverse Origins"
        subtitle="Green bean Arabica specialty — from Indonesian highlands to your cup."
        image="https://picsum.photos/seed/arsyam-coffee-hero/1920/700"
      />

      {/* Products */}
      <section className="bg-cream py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-6 md:grid-cols-2">
            {PRODUCTS.map((p) => (
              <div key={p.seed} className="group overflow-hidden rounded-lg border border-forest/10 bg-white shadow-sm transition hover:shadow-md">
                <img
                  src={`https://picsum.photos/seed/${p.seed}/700/440`}
                  alt={p.title}
                  className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[0.7rem] uppercase tracking-[0.25em] text-gold-dark">{p.origin}</p>
                      <h3 className="serif mt-1 text-xl font-bold text-forest">{p.title}</h3>
                    </div>
                    {p.rare && (
                      <span className="shrink-0 rounded-full bg-gold px-3 py-1 text-[0.68rem] font-bold uppercase tracking-wide text-coffee">
                        Rare
                      </span>
                    )}
                  </div>
                  <p className="mt-4 text-[0.88rem] leading-relaxed text-text-mid">{p.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.notes.map((n) => (
                      <span key={n} className="rounded-full border border-forest/15 px-3 py-1 text-[0.72rem] text-forest/80">
                        {n}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 text-[0.8rem] font-semibold text-gold-dark transition hover:text-forest"
                    >
                      Inquire
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Grades */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-px overflow-hidden rounded-lg bg-forest/10 sm:grid-cols-2 lg:grid-cols-4">
            {GRADES.map((g) => (
              <div key={g.label} className="bg-white p-8 text-center">
                <p className="serif text-3xl font-bold text-gold-dark">{g.value}</p>
                <p className="mt-2 text-[0.78rem] uppercase tracking-[0.2em] text-text-mid">{g.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
