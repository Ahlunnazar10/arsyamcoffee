import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import Reveal from "@/components/Reveal";
import { LogoMark } from "@/components/Logo";

function IconArrowRight() {
	return (
		<svg
			className="h-4 w-4"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.8"
		>
			<path d="M5 12h14M13 6l6 6-6 6" />
		</svg>
	);
}

function IconLeaf() {
	return (
		<svg
			className="h-8 w-8"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.4"
		>
			<path d="M4 20c0-11 7-16 16-16 0 9-5 16-16 16z" />
			<path d="M4 20c4-6 8-9 12-11" />
		</svg>
	);
}

function IconShield() {
	return (
		<svg
			className="h-8 w-8"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.4"
		>
			<path d="M12 2l8 3v6c0 5.25-3.4 9.74-8 11-4.6-1.26-8-5.75-8-11V5l8-3z" />
			<path d="M9 12l2 2 4-4" />
		</svg>
	);
}

function IconDiamond() {
	return (
		<svg
			className="h-8 w-8"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.4"
		>
			<path d="M6 3h12l4 6-10 12L2 9l4-6z" />
			<path d="M2 9h20M9 3l-2 6 5 12M15 3l2 6-5 12" />
		</svg>
	);
}

function IconHands() {
	return (
		<svg
			className="h-8 w-8"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.4"
		>
			<path d="M11 17l-2-2-2 2-4-4 6-6 6 6-4 4z" />
			<path d="M13 17l4-4 4 4-4 4-4-4z" />
			<path d="M7 11L3 5M11 7V3M15 7v4M19 5v6" />
		</svg>
	);
}

function IconGlobe() {
	return (
		<svg
			className="h-8 w-8"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.4"
		>
			<circle cx="12" cy="12" r="10" />
			<path d="M2 12h20M12 2a15.3 15.3 0 010 20 15.3 15.3 0 010-20z" />
		</svg>
	);
}

const FEATURES = [
	{ icon: <IconLeaf />, label: "Sustainable Practices" },
	{ icon: <IconShield />, label: "Traceable Supply Chain" },
	{ icon: <IconDiamond />, label: "Specialty Quality" },
	{ icon: <IconHands />, label: "Supporting Farmers" },
	{ icon: <IconGlobe />, label: "Global Market Ready" },
];

const COFFEES = [
	{
		title: "Green Bean Arabica Specialty Full Washed",
		desc: "Clean, bright and balanced flavor.",
		seed: "coffee-washed",
	},
	{
		title: "Green Bean Arabica Specialty Natural",
		desc: "Rich body with natural sweetness.",
		seed: "coffee-natural",
	},
	{
		title: "Green Bean Arabica Specialty Semi Washed",
		desc: "Smooth taste with complex notes.",
		seed: "coffee-semi",
	},
];

export default function Home() {
	return (
		<>
			{/* ═══════ HERO SLIDER ═══════ */}
			<HeroSlider />

			{/* ═══════ FEATURES BAR ═══════ */}
			<section className="border-b border-forest/10 bg-cream">
				<div className="mx-auto flex max-w-300 flex-wrap items-center justify-center gap-x-10 gap-y-5 px-6 py-8 md:justify-between">
					{FEATURES.map((f, i) => (
						<Reveal key={i} delay={i * 80} distance={20}>
							<div className="flex items-center gap-3">
								<span className="text-forest/80">{f.icon}</span>
								<span className="max-w-20 text-[0.82rem] leading-snug text-forest">
									{f.label}
								</span>
							</div>
						</Reveal>
					))}
				</div>
			</section>

			{/* ═══════ OUR COFFEE ═══════ */}
			<section className="bg-white py-20">
				<div className="mx-auto max-w-300 px-6">
					<Reveal>
						<div className="mb-14 text-center">
							<p className="section-divider-gold mb-3 text-[0.72rem] uppercase tracking-[0.35em] text-forest/80">
								Our Coffee
							</p>
							<h2 className="serif text-3xl font-bold text-forest md:text-[2.2rem]">
								Exceptional Quality, Diverse Origins
							</h2>
						</div>
					</Reveal>

					<div className="grid gap-6 md:grid-cols-3">
						{COFFEES.map((c, i) => (
							<Reveal key={c.seed} delay={i * 120} distance={30}>
								<div className="group h-full overflow-hidden rounded-lg border border-forest/10 bg-cream shadow-sm transition hover:shadow-md">
									<img
										src={`https://picsum.photos/seed/${c.seed}/600/400`}
										alt={c.title}
										className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
										loading="lazy"
									/>
									<div className="p-6">
										<h3 className="serif text-center text-[1.05rem] font-bold leading-snug text-forest">
											{c.title}
										</h3>
										<p className="mt-3 text-center text-[0.82rem] text-text-mid">
											{c.desc}
										</p>
										<div className="mt-5 flex justify-center">
											<Link
												href="/our-coffee"
												className="inline-flex items-center gap-2 text-[0.8rem] font-semibold text-gold-dark transition hover:text-forest"
											>
												Learn More
												<IconArrowRight />
											</Link>
										</div>
									</div>
								</div>
							</Reveal>
						))}
					</div>
				</div>
			</section>

			{/* ═══════ ABOUT ARSYAM ═══════ */}
			<section className="bg-cream py-20">
				<div className="mx-auto grid max-w-300 items-center gap-12 px-6 md:grid-cols-[1.5fr_1fr]">
					<Reveal direction="left" distance={40}>
						<img
							src="https://picsum.photos/seed/arsyam-plantabout/900/620"
							alt="ARSYAM coffee plantation"
							className="h-full min-h-95 rounded-lg object-cover shadow-md"
							loading="lazy"
						/>
					</Reveal>

					<div className="flex items-center gap-8">
						<Reveal delay={100} className="flex-1">
							<p className="mb-4 text-[0.72rem] uppercase tracking-[0.3em] text-gold-dark">
								About Arsyam
							</p>
							<h2 className="serif text-3xl font-bold leading-snug text-forest md:text-[2rem]">
								Rooted in Heritage,
								<br />
								Growing for a Better Future
							</h2>
							<p className="mt-6 max-w-md text-[0.92rem] leading-relaxed text-text-mid">
								Arsyam Coffee is proudly produced in the highlands of Indonesia,
								supporting local farmers, promoting sustainable agriculture, and
								delivering the finest specialty coffee to the world.
							</p>
							<Link
								href="/about-us"
								className="mt-8 inline-flex items-center gap-3 rounded-full bg-gold px-6 py-3 text-[0.82rem] font-semibold text-coffee shadow-sm transition hover:bg-gold-dark hover:text-cream"
							>
								Our Story
								<IconArrowRight />
							</Link>
						</Reveal>

						<Reveal
							delay={250}
							direction="right"
							distance={20}
							className="shrink-0"
						>
							<div className="hidden flex-col items-center gap-3 md:flex">
								<LogoMark />
								<div className="text-center">
									<p className="serif text-lg font-bold tracking-wide text-forest">
										ARSYAM
									</p>
									<p className="text-[0.55rem] tracking-[0.18em] uppercase text-gold-dark">
										Nusantara Sejahtera
									</p>
									<p className="serif mt-1 text-[0.7rem] italic text-forest/60">
										Authentic. Ethical. Exquisite.
									</p>
								</div>
							</div>
						</Reveal>
					</div>
				</div>
			</section>

			{/* ═══════ CTA BANNER ═══════ */}
			<section className="relative overflow-hidden py-16">
				<div className="absolute inset-0">
					<img
						src="https://picsum.photos/seed/arsyam-banncup/1600/500"
						alt=""
						className="h-full w-full object-cover"
						loading="lazy"
					/>
					<div className="absolute inset-0 bg-linear-to-r from-forest via-forest/45 to-forest/40" />
				</div>
				<div className="relative z-10 mx-auto max-w-300 px-6">
					<Reveal className="mx-auto max-w-2xl text-center">
						<h2 className="serif text-3xl font-bold text-cream md:text-4xl">
							Let&apos;s Grow Together
						</h2>
						<p className="mt-3 text-[0.95rem] text-cream/75">
							Partner with us for premium Indonesian coffee.
						</p>
						<Link
							href="/contact"
							className="mt-7 inline-flex items-center gap-3 rounded-full bg-gold px-7 py-3 text-[0.85rem] font-semibold text-coffee shadow-md transition hover:bg-gold-dark hover:text-cream"
						>
							Contact Us
							<IconArrowRight />
						</Link>
					</Reveal>
				</div>
			</section>
		</>
	);
}
