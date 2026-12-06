import Link from "next/link";
import { LogoMark } from "./Logo";

const FOOTER_NAV = [
	{ label: "Home", href: "/" },
	{ label: "About Us", href: "/about-us" },
	{ label: "Our Coffee", href: "/our-coffee" },
	{ label: "Sustainability", href: "/sustainability" },
	{ label: "Our Origin", href: "/our-origin" },
	{ label: "Contact", href: "/contact" },
];

function SocialIcon({
	children,
	label,
}: {
	children: React.ReactNode;
	label: string;
}) {
	return (
		<a
			href="#"
			aria-label={label}
			className="flex h-8 w-8 items-center justify-center rounded-full border border-cream/25 text-cream/80 transition hover:border-gold hover:text-gold"
		>
			{children}
		</a>
	);
}

function IconLinkedIn() {
	return (
		<svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
			<path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5C0 2.12 1.11 1 2.5 1s2.48 1.12 2.48 2.5zM.24 8.36h4.52V23.5H.24V8.36zM8.78 8.36h4.34v2.06h.06c.6-1.14 2.08-2.34 4.28-2.34 4.58 0 5.42 3.02 5.42 6.94V23.5h-4.52v-8.08c0-1.94-.04-4.42-2.7-4.42-2.7 0-3.1 2.1-3.1 4.3V23.5H8.78V8.36z" />
		</svg>
	);
}

function IconInstagram() {
	return (
		<svg
			className="h-4 w-4"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.8"
		>
			<rect x="2" y="2" width="20" height="20" rx="5" />
			<circle cx="12" cy="12" r="5" />
			<circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
		</svg>
	);
}

function IconYouTube() {
	return (
		<svg
			className="h-4 w-4"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.8"
		>
			<rect x="2" y="5" width="20" height="14" rx="4" />
			<path d="M10 9l5 3-5 3V9z" fill="currentColor" stroke="none" />
		</svg>
	);
}

function IconX() {
	return (
		<svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
			<path d="M18.24 2H23l-6.56 7.47L24 22h-5.3l-4.64-6.05L9.12 22H4.3l7-8L2.4 2h5.36l4.17 5.5L18.24 2z" />
		</svg>
	);
}

export default function Footer() {
	return (
		<footer className="bg-forest text-cream">
			<div className="mx-auto grid max-w-[1200px] gap-10 px-6 py-12 md:grid-cols-[1.4fr_2fr_1fr]">
				{/* Brand */}
				<div>
					<div className="flex items-center gap-3">
						<LogoMark variant="light" />
						<div>
							<p className="serif text-xl font-bold tracking-wide">ARSYAM</p>
							<p className="text-[0.6rem] tracking-[0.2em] uppercase text-gold">
								Nusantara Sejahtera
							</p>
						</div>
					</div>
					<p className="mt-5 text-[0.85rem] leading-relaxed text-cream/70">
						Sustainable coffee, traceable from farm to cup. Supporting farmers
						and enriching the world.
					</p>
				</div>

				{/* Nav */}
				<div>
					<p className="mb-5 text-[0.7rem] uppercase tracking-[0.25em] text-gold">
						Navigate
					</p>
					<nav className="grid grid-cols-2 gap-x-8 gap-y-3 text-[0.85rem]">
						{FOOTER_NAV.map((item) => (
							<Link
								key={item.href}
								href={item.href}
								className="text-cream/75 transition hover:text-gold"
							>
								{item.label}
							</Link>
						))}
					</nav>
					<div className="mt-8 flex items-center gap-3">
						<SocialIcon label="LinkedIn">
							<IconLinkedIn />
						</SocialIcon>
						<SocialIcon label="Instagram">
							<IconInstagram />
						</SocialIcon>
						<SocialIcon label="YouTube">
							<IconYouTube />
						</SocialIcon>
						<SocialIcon label="X">
							<IconX />
						</SocialIcon>
					</div>
				</div>

				{/* Contact */}
				<div>
					<p className="mb-5 text-[0.7rem] uppercase tracking-[0.25em] text-gold">
						Contact
					</p>
					<div className="space-y-3 text-[0.85rem] text-cream/75">
						<p>
							<a
								href="mailto:info@arsyamcoffee.com"
								className="underline decoration-gold/40 underline-offset-4 hover:text-gold"
							>
								info@arsyamcoffee.com
							</a>
						</p>
						<p>Indonesia — Highlands</p>
					</div>
				</div>
			</div>

			{/* Bottom bar */}
			<div className="border-t border-cream/10">
				<div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-2 px-6 py-4 text-[0.72rem] text-cream/50 md:flex-row">
					<p>© 2026 PT Arsyam Nusantara Sejahtera.</p>
					<p>All rights reserved.</p>
				</div>
			</div>
		</footer>
	);
}
