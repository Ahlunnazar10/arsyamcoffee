import Link from "next/link";
import PageHero, { pageMeta } from "@/components/PageHero";

export const metadata = pageMeta(
  "Our Origin",
  "From the volcanic highlands of Indonesia — the terroir that makes Arsyam coffee extraordinary."
);

const ORIGINS = [
  {
    seed: "origin-sumatra",
    region: "North Sumatra",
    elev: "1,300–1,600m",
    desc: "Lush jungle hillsides near Lake Toba. Rich soil, slow maturation, and consistently brilliant acidity in our washed process lots.",
  },
  {
    seed: "origin-java",
    region: "Java",
    elev: "1,400–1,700m",
    desc: "The shadow of Mount Merapi. High mineral content in the volcanic soil gives our natural process cherries their deep sweetness.",
  },
  {
    seed: "origin-sulawesi",
    region: "Sulawesi",
    elev: "1,200–1,500m",
    desc: "Rugged, remote highlands where traditional methods still prevail. Semi-washed process produces the complex, full-bodied cup.",
  },
  {
    seed: "origin-flores",
    region: "Flores",
    elev: "1,500m+",
    desc: "Our highest, rarest origin. Geisha varietal thrives here — floral, tea-like, and our most limited lot each season.",
  },
];

export default function OurOriginPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Origin"
        title="The Highlands of Indonesia"
        subtitle="Volcanic soil. Mist. Mist. Patience."
        image="https://picsum.photos/seed/arsyam-origin-hero/1920/700"
      />

      <section className="bg-cream py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-6 md:grid-cols-2">
            {ORIGINS.map((o) => (
              <div key={o.seed} className="group overflow-hidden rounded-lg border border-forest/10 bg-white shadow-sm">
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={`https://picsum.photos/seed/${o.seed}/800/420`}
                    alt={o.region}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-forest/85 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-wide text-cream">
                    {o.elev}
                  </span>
                </div>
                <div className="p-7">
                  <h3 className="serif text-xl font-bold text-forest">{o.region}</h3>
                  <p className="mt-3 text-[0.88rem] leading-relaxed text-text-mid">{o.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <h2 className="serif text-2xl font-bold text-forest">Visit an Origin Farm</h2>
          <p className="mt-4 text-[0.92rem] leading-relaxed text-text-mid">
            Small groups only. Guided by the growers themselves. Ask us how to arrange a visit.
          </p>
          <Link
            href="/contact"
            className="mt-7 inline-flex items-center gap-3 rounded-full bg-gold px-7 py-3 text-[0.85rem] font-semibold text-coffee transition hover:bg-gold-dark hover:text-cream"
          >
            Request a Visit
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
