"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { LogoMark } from "./Logo";

type Slide = {
	seed: string;
	eyebrow: string;
	title: string;
	tagline: string;
	desc: string;
	ctaLabel: string;
	ctaHref: string;
};

const SLIDES: Slide[] = [
	{
		seed: "arsyam-hero-coffee",
		eyebrow: "PT ARSYAM NUSANTARA SEJAHTERA",
		title: "Premium Specialty\nCoffee from Indonesia",
		tagline: "Authentic. Ethical. Exquisite.",
		desc: "Sustainable coffee, traceable from farm to cup, supporting farmers and enriching the world.",
		ctaLabel: "Explore Our Coffee",
		ctaHref: "/our-coffee",
	},
	{
		seed: "arsyam-hero-farm",
		eyebrow: "PT ARSYAM NUSANTARA SEJAHTERA",
		title: "Rooted in Heritage,\nGrowing for a Better Future",
		tagline: "Sustainable. Transparent. Premium.",
		desc: "Our highland farms support local communities and preserve the environment — coffee done right.",
		ctaLabel: "Our Story",
		ctaHref: "/about-us",
	},
	{
		seed: "arsyam-hero-origins",
		eyebrow: "PT ARSYAM NUSANTARA SEJAHTERA",
		title: "Diverse Origins,\nOne Extraordinary Standard",
		tagline: "Authentic. Ethical. Exquisite.",
		desc: "From Sumatra to Flores — every lot is cupped, graded, and traceable to the exact farm.",
		ctaLabel: "Our Origin",
		ctaHref: "/our-origin",
	},
];

const AUTO_MS = 6000;

export default function HeroSlider() {
	const [idx, setIdx] = useState(0);
	const [paused, setPaused] = useState(false);
	const len = SLIDES.length;

	const go = useCallback((n: number) => setIdx(((n % len) + len) % len), [len]);

	useEffect(() => {
		if (paused) return;
		const t = setInterval(() => go(idx + 1), AUTO_MS);
		return () => clearInterval(t);
	}, [idx, paused, go]);

	const slide = SLIDES[idx];

	return (
		<section
			className="relative overflow-hidden h-screen"
			onMouseEnter={() => setPaused(true)}
			onMouseLeave={() => setPaused(false)}
		>
			{/* Slider track */}
			<div
				className="absolute inset-0 transition-transform duration-1000 ease-in-out"
				style={{ transform: `translateX(-${idx * 100}%)` }}
			>
				{SLIDES.map((s) => (
					<div key={s.seed} className="h-full w-full shrink-0">
						<img
							src="https://www.translognews.id/wp-content/uploads/2026/07/kebun-kopi.jpg"
							alt=""
							className="absolute inset-0 h-full w-full object-cover"
							loading="eager"
						/>
					</div>
				))}
			</div>

			{/* Gradient overlay */}
			<div className="hero-gradient absolute inset-0" />

			{/* Content */}
			<div className="relative z-10 mx-auto flex h-full max-w-300 flex-col justify-center px-6 top-[-20]">
				<div key={idx} className="hero-content-anim">
					<p className="mb-6 flex items-center gap-4 text-[0.72rem] uppercase tracking-[0.3em] text-forest/80">
						{slide.eyebrow}
						<span className="h-px w-10 bg-gold" />
					</p>
					<h1 className="serif max-w-4xl text-4xl font-bold leading-[1.15] text-forest md:text-5xl lg:text-[3.2rem]">
						{slide.title.split("\n").map((line, i, arr) => (
							<span key={i}>
								{line}
								{i < arr.length - 1 ? <br /> : null}
							</span>
						))}
					</h1>
					<p className="serif mt-5 text-lg italic text-forest/90 md:text-xl">
						{slide.tagline}
					</p>
					<p className="mt-5 max-w-sm text-[0.9rem] leading-relaxed text-forest/75">
						{slide.desc}
					</p>
					<Link
						href={slide.ctaHref}
						className="mt-7 inline-flex items-center gap-3 rounded-full bg-gold px-7 py-3.5 text-[0.85rem] font-semibold text-coffee shadow-md transition hover:bg-gold-dark hover:text-cream"
					>
						{slide.ctaLabel}
						<svg
							className="h-4 w-4"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="1.8"
						>
							<path d="M5 12h14M13 6l6 6-6 6" />
						</svg>
					</Link>
				</div>

				{/* Dots + arrows */}
				<div className="mt-10 flex items-center gap-4">
					<div className="flex items-center gap-2">
						{SLIDES.map((_, i) => (
							<button
								key={i}
								onClick={() => go(i)}
								aria-label={`Go to slide ${i + 1}`}
								className={`h-2 rounded-full transition-all duration-300 ${
									i === idx ? "w-6 bg-gold" : "w-2 bg-forest/25"
								}`}
							/>
						))}
					</div>
					<div className="ml-4 flex items-center gap-2">
						<button
							onClick={() => go(idx - 1)}
							aria-label="Previous slide"
							className="flex h-9 w-9 items-center justify-center rounded-full border border-forest/30 text-forest transition hover:border-gold hover:bg-gold/10"
						>
							<svg
								className="h-4 w-4"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="2"
							>
								<path d="M15 18l-6-6 6-6" />
							</svg>
						</button>
						<button
							onClick={() => go(idx + 1)}
							aria-label="Next slide"
							className="flex h-9 w-9 items-center justify-center rounded-full border border-forest/30 text-forest transition hover:border-gold hover:bg-gold/10"
						>
							<svg
								className="h-4 w-4"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="2"
							>
								<path d="M9 6l6 6-6 6" />
							</svg>
						</button>
					</div>
				</div>
			</div>
		</section>
	);
}
