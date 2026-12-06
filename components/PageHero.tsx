import type { Metadata } from "next";
type PageHeroProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  image?: string;
  children?: React.ReactNode;
};

export function pageMeta(
  title: string,
  description?: string
): Metadata {
  return {
    title,
    description,
  };
}

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  children,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden">
      {image && (
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image}
            alt=""
            className="h-full w-full object-cover"
            loading="eager"
          />
          <div className="hero-gradient absolute inset-0" />
        </div>
      )}
      <div className="relative z-10 mx-auto max-w-[1200px] px-6 py-20 md:py-28">
        {eyebrow && (
          <p className="mb-4 text-[0.72rem] uppercase tracking-[0.3em] text-gold-dark">
            {eyebrow}
          </p>
        )}
        <h1 className="serif max-w-2xl text-4xl font-bold leading-tight text-forest md:text-5xl">
          {title}
        </h1>
        {subtitle && (
          <p className="serif mt-4 text-lg italic text-forest/80">{subtitle}</p>
        )}
        {children}
      </div>
    </section>
  );
}
