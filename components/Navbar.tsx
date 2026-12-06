"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Logo from "./Logo";

const NAV = [
	{ label: "Home", href: "/" },
	{ label: "About Us", href: "/about-us" },
	{ label: "Our Coffee", href: "/our-coffee" },
	{ label: "Sustainability", href: "/sustainability" },
	{ label: "Our Origin", href: "/our-origin" },
	{ label: "Gallery", href: "/gallery" },
	{ label: "Contact", href: "/contact" },
];

function IconMail() {
	return (
		<svg
			className="h-4 w-4"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.5"
		>
			<rect x="2" y="4" width="20" height="16" rx="2" />
			<path d="M2 7l10 6 10-6" />
		</svg>
	);
}

function IconGlobe() {
	return (
		<svg
			className="h-4 w-4"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.5"
		>
			<circle cx="12" cy="12" r="10" />
			<path d="M2 12h20M12 2a15.3 15.3 0 010 20 15.3 15.3 0 010-20z" />
		</svg>
	);
}

function IconBag() {
	return (
		<svg
			className="h-4 w-4"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.5"
		>
			<path d="M6 7h12l1 14H5L6 7z" />
			<path d="M9 7V5a3 3 0 016 0v2" />
		</svg>
	);
}

function IconChevron() {
	return (
		<svg
			className="h-3.5 w-3.5"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
		>
			<path d="M6 9l6 6 6-6" />
		</svg>
	);
}

function IconMenu() {
	return (
		<svg
			className="h-6 w-6"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.8"
		>
			<path d="M4 7h16M4 12h16M4 17h16" />
		</svg>
	);
}

export default function Navbar() {
	const pathname = usePathname();
	const [open, setOpen] = useState(false);

	return (
		<header>
			{/* Top bar */}
			<div className="bg-forest text-cream">
				<div className="mx-auto flex max-w-300 items-center justify-between px-6 py-2.5 text-[0.78rem]">
					<p className="font-serif italic tracking-wide opacity-90">
						Authentic. Ethical. Exquisite.
					</p>
					<div className="flex items-center gap-5">
						<a
							href="mailto:info@arsyamcoffee.com"
							className="flex items-center gap-2 opacity-90 hover:opacity-100"
						>
							<IconMail />
							<span className="hidden md:inline">info@arsyamcoffee.com</span>
						</a>
						<span className="flex items-center gap-1.5 rounded-full border border-cream/30 px-3 py-1 text-[0.72rem] tracking-wide">
							<IconGlobe />
							EN
							<IconChevron />
						</span>
					</div>
				</div>
			</div>

			{/* Main nav */}
			<div className="sticky top-0 z-40 border-b border-forest/10 bg-cream backdrop-blur">
				<div className="mx-auto flex max-w-300 items-center justify-between px-6 py-4">
					<Logo />

					<nav className="hidden items-center gap-7 lg:flex">
						{NAV.map((item) => {
							const active =
								pathname === item.href ||
								(item.href !== "/" && pathname.startsWith(item.href));
							return (
								<Link
									key={item.href}
									href={item.href}
									className={`text-[0.85rem] tracking-wide transition-colors ${
										active
											? "text-forest font-semibold underline decoration-gold decoration-2 underline-offset-8"
											: "text-text-mid hover:text-forest"
									}`}
								>
									{item.label}
								</Link>
							);
						})}
					</nav>

					<div className="flex items-center gap-3">
						<Link
							href="/contact"
							className="hidden items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-[0.82rem] font-semibold text-coffee shadow-sm transition hover:bg-gold-dark hover:text-cream lg:flex"
						>
							<IconBag />
							Shop New
						</Link>
						<button
							onClick={() => setOpen(!open)}
							className="text-forest lg:hidden"
							aria-label="Toggle menu"
						>
							<IconMenu />
						</button>
					</div>
				</div>

				{open && (
					<div className="border-t border-forest/10 bg-white px-6 py-4 lg:hidden">
						<nav className="flex flex-col gap-3">
							{NAV.map((item) => (
								<Link
									key={item.href}
									href={item.href}
									onClick={() => setOpen(false)}
									className="text-[0.9rem] text-forest"
								>
									{item.label}
								</Link>
							))}
							<Link
								href="/contact"
								onClick={() => setOpen(false)}
								className="mt-2 flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-[0.82rem] font-semibold text-coffee"
							>
								<IconBag />
								Shop New
							</Link>
						</nav>
					</div>
				)}
			</div>
		</header>
	);
}
