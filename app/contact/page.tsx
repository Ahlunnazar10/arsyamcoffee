import PageHero, { pageMeta } from "@/components/PageHero";

export const metadata = pageMeta(
	"Contact",
	"Partner with PT Arsyam Nusantara Sejahtera — premium Indonesian specialty coffee.",
);

export default function ContactPage() {
	return (
		<>
			<PageHero
				eyebrow="Contact"
				title="Let's Grow Together"
				subtitle="Reach out to partner, buy, or simply say hello."
				image="https://picsum.photos/seed/arsyam-contact-hero/1920/600"
			/>

			<section className="bg-cream py-20">
				<div className="mx-auto grid max-w-[1000px] gap-12 px-6 md:grid-cols-[1.2fr_1fr]">
					{/* Form */}
					<div>
						<p className="mb-4 text-[0.72rem] uppercase tracking-[0.3em] text-gold-dark">
							Send a Message
						</p>
						<h2 className="serif text-2xl font-bold text-forest">
							We reply within 2 business days.
						</h2>
						<form className="mt-8 space-y-5">
							<div className="grid gap-5 sm:grid-cols-2">
								<label className="block">
									<span className="text-[0.78rem] font-semibold text-forest">
										Name
									</span>
									<input
										type="text"
										name="name"
										required
										className="mt-1.5 w-full rounded border border-forest/20 bg-white px-4 py-2.5 text-[0.88rem] outline-none focus:border-gold"
									/>
								</label>
								<label className="block">
									<span className="text-[0.78rem] font-semibold text-forest">
										Email
									</span>
									<input
										type="email"
										name="email"
										required
										className="mt-1.5 w-full rounded border border-forest/20 bg-white px-4 py-2.5 text-[0.88rem] outline-none focus:border-gold"
									/>
								</label>
							</div>
							<label className="block">
								<span className="text-[0.78rem] font-semibold text-forest">
									Subject
								</span>
								<input
									type="text"
									name="subject"
									className="mt-1.5 w-full rounded border border-forest/20 bg-white px-4 py-2.5 text-[0.88rem] outline-none focus:border-gold"
								/>
							</label>
							<label className="block">
								<span className="text-[0.78rem] font-semibold text-forest">
									Message
								</span>
								<textarea
									name="body"
									rows={5}
									required
									className="mt-1.5 w-full rounded border border-forest/20 bg-white px-4 py-2.5 text-[0.88rem] outline-none focus:border-gold"
								/>
							</label>
							<a
								href="mailto:info@arsyamcoffee.com"
								className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3 text-[0.85rem] font-semibold text-coffee shadow-sm transition hover:bg-gold-dark hover:text-cream"
							>
								Open Email Client
								<svg
									className="h-4 w-4"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="1.8"
								>
									<path d="M5 12h14M13 6l6 6-6 6" />
								</svg>
							</a>
						</form>
					</div>

					{/* Info */}
					<div>
						<p className="mb-4 text-[0.72rem] uppercase tracking-[0.3em] text-gold-dark">
							Direct
						</p>
						<div className="space-y-6 text-[0.9rem] text-forest">
							<div>
								<p className="text-[0.75rem] uppercase tracking-wide text-text-mid">
									Email
								</p>
								<a
									href="mailto:info@arsyamcoffee.com"
									className="mt-1 block break-all underline decoration-gold/40 underline-offset-4 hover:text-gold-dark"
								>
									info@arsyamcoffee.com
								</a>
							</div>
							<div>
								<p className="text-[0.75rem] uppercase tracking-wide text-text-mid">
									Based In
								</p>
								<p className="mt-1">Indonesia — High Region</p>
							</div>
							<div>
								<p className="text-[0.75rem] uppercase tracking-wide text-text-mid">
									Hours
								</p>
								<p className="mt-1">Mon–Fri, 09:00–17:00 WIB</p>
							</div>
						</div>
						<div className="mt-10 overflow-hidden rounded-lg">
							<img
								src="https://picsum.photos/seed/arsyam-map/600/360"
								alt="Origin map"
								className="w-full object-cover"
								loading="lazy"
							/>
						</div>
					</div>
				</div>
			</section>
		</>
	);
}
