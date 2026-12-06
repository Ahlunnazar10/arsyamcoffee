import Link from "next/link";
import PageHero, { pageMeta } from "@/components/PageHero";

export const metadata = pageMeta(
  "About Us",
  "The story of PT Arsyam Nusantara Sejahtera — rooted in heritage, growing for a better future."
);

const VALUES = [
  { title: "Quality First", desc: "Every batch is cupped, graded and tested to specialty standard before it leaves our gate." },
  { title: "Farmers First", desc: "We pay above-market rates and build long-term relationships with the growers who make it possible." },
  { title: "Planet First", desc: "Shade-grown, chemical-free, carbon-aware. The forest is part of the harvest, not an obstacle." },
  { title: "Global Standards", desc: "Traceable from lot to cup, compliant for the world's most demanding specialty markets." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Rooted in Heritage, Growing for a Better Future"
        subtitle="The story of PT Arsyam Nusantara Sejahtera."
        image="https://picsum.photos/seed/arsyam-about-hero/1920/700"
      />

      {/* Story */}
      <section className="bg-cream py-20">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-6 md:grid-cols-2">
          <div>
            <p className="mb-4 text-[0.72rem] uppercase tracking-[0.3em] text-gold-dark">Our Story</p>
            <h2 className="serif text-3xl font-bold text-forest">
              Three Generations of Indonesian Coffee
            </h2>
            <p className="mt-6 text-[0.92rem] leading-relaxed text-text-mid">
              Arsyam began with a single family farm in the misted highlands of
              Indonesia, where the first Arabica trees were planted in the
              shadow of volcanic soil. What started as a local harvest is now a
              specialty export operation that partners with over 200
              smallholder growers across multiple origins.
            </p>
            <p className="mt-4 text-[0.92rem] leading-relaxed text-text-mid">
              The name Arsyam comes from the Arabic word &ldquo;arsy&rdquo; —
              the highest throne, the pinnacle of creation. It is also a
              promise: that what we grow will always be treated with reverence,
              and that the people who grow it will always be the first to
              benefit.
            </p>
          </div>
          <img
            src="https://picsum.photos/seed/arsyam-story-farm/800/600"
            alt="ARSYAM farm history"
            className="h-full min-h-[320px] rounded-lg object-cover shadow-md"
            loading="lazy"
          />
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="mb-14 text-center">
            <p className="section-divider-gold mb-3 text-[0.72rem] uppercase tracking-[0.35em] text-forest/80">
              Our Values
            </p>
            <h2 className="serif text-3xl font-bold text-forest">What We Stand For</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-4">
            {VALUES.map((v) => (
              <div key={v.title} className="rounded-lg border border-forest/10 bg-cream p-6 text-center">
                <h3 className="serif text-lg font-bold text-forest">{v.title}</h3>
                <p className="mt-3 text-[0.82rem] leading-relaxed text-text-mid">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-forest py-16">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <h2 className="serif text-3xl font-bold text-cream">Come See Where the Story Grew</h2>
          <p className="mt-3 text-cream/75">Visit our origin farms in Indonesia. The best coffee is best understood in person.</p>
          <Link
            href="/our-origin"
            className="mt-7 inline-flex items-center gap-3 rounded-full bg-gold px-7 py-3 text-[0.85rem] font-semibold text-coffee transition hover:bg-gold-dark hover:text-cream"
          >
            Explore Our Origins
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
