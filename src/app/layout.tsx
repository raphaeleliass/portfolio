import type { Metadata } from "next";
import { Archivo, Bricolage_Grotesque, Onest } from "next/font/google";
import "./globals.css";

// Three sans voices: display for names and titles, text for reading, a narrow label face for metadata.
const displayFont = Bricolage_Grotesque({
	variable: "--font-display",
	subsets: ["latin"],
	axes: ["opsz", "wdth"],
});
const textFont = Onest({ variable: "--font-text", subsets: ["latin"] });
const labelFont = Archivo({
	variable: "--font-label",
	subsets: ["latin"],
	axes: ["wdth"],
});

export const metadata: Metadata = {
	metadataBase: new URL("https://raphaelelias.dev"),
	title: {
		default: "Raphael Elias | Desenvolvedor Full-Stack React e Next.js",
		template: "%s | Raphael Elias",
	},
	description:
		"Raphael Elias, desenvolvedor full-stack com React, Next.js, TypeScript e Node.js. Conheça minha trajetória, explore meus apps e leia artigos de desenvolvimento web.",
	authors: [{ name: "Raphael Elias", url: "https://raphaelelias.dev" }],
	creator: "Raphael Elias",
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-image-preview": "large",
			"max-snippet": -1,
			"max-video-preview": -1,
		},
	},
	openGraph: {
		title: "Raphael Elias | Desenvolvedor Full-Stack React e Next.js",
		description:
			"Raphael Elias, desenvolvedor full-stack com React, Next.js, TypeScript e Node.js. Conheça minha trajetória, explore meus apps e leia artigos de desenvolvimento web.",
		url: "https://raphaelelias.dev",
		siteName: "Raphael Elias",
		images: [
			{
				url: "https://raphaelelias.dev/website-preview.png",
				width: 883,
				height: 552,
				alt: "Portfólio de Raphael Elias, desenvolvedor full-stack",
			},
		],
		locale: "pt_BR",
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title: "Raphael Elias | Desenvolvedor Full-Stack React e Next.js",
		description:
			"Raphael Elias, desenvolvedor full-stack com React, Next.js, TypeScript e Node.js. Conheça minha trajetória, explore meus apps e leia artigos de desenvolvimento web.",
		creator: "@faeleliass",
		images: [
			{
				url: "https://raphaelelias.dev/website-preview.png",
				alt: "Portfólio de Raphael Elias, desenvolvedor full-stack",
			},
		],
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="pt-BR">
			<body
				className={`${displayFont.variable} ${textFont.variable} ${labelFont.variable} antialiased`}
			>
				<noscript>
					<style>
						{
							"[data-reveal]{opacity:1!important;transform:none!important;filter:none!important}"
						}
					</style>
				</noscript>
				{children}
			</body>
		</html>
	);
}
