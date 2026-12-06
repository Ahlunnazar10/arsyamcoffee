import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LenisProvider } from "./lenis-provider";

const playfair = Playfair_Display({
	variable: "--font-playfair",
	subsets: ["latin"],
});

const inter = Inter({
	variable: "--font-sans",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: {
		default: "ARSYAM — Premium Specialty Coffee from Indonesia",
		template: "%s | ARSYAM",
	},
	description:
		"ARSYAM Nusantara Sejahtera — sustainable, traceable specialty coffee from Indonesian highlands. Authentic. Ethical. Exquisite.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html lang="en" className={`${playfair.variable} ${inter.variable}`}>
			<body className="flex min-h-screen flex-col">
				<LenisProvider>
					<Navbar />
					<main className="flex-1">{children}</main>
					<Footer />
				</LenisProvider>
			</body>
		</html>
	);
}
