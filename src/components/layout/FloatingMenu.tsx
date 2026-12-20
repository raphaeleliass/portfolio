"use client";

import { useEffect, useRef } from "react";

const sectionLinks = [
	{ href: "#projetos", label: "Projetos" },
	{ href: "#trajetoria", label: "Trajetória" },
	{ href: "#sobre", label: "Sobre" },
	{ href: "#artigos", label: "Blog" },
	{ href: "#contato", label: "Contato" },
];

// The header's midline, where it decides which band it sits on.
const headerMidlinePx = 32;

// The header takes the ground of the band beneath it, so scrolling text never shows through.
// Without JavaScript it falls back to blending by difference, which stays readable on both grounds.
export default function FloatingMenu() {
	const headerRef = useRef<HTMLElement>(null);

	useEffect(() => {
		const header = headerRef.current;
		if (!header) return;
		let frameRequest = 0;

		function updateGround() {
			frameRequest = 0;
			const bands = document.querySelectorAll<HTMLElement>(".band");
			for (const band of bands) {
				const bandBounds = band.getBoundingClientRect();
				if (
					bandBounds.top <= headerMidlinePx &&
					bandBounds.bottom > headerMidlinePx
				) {
					header?.setAttribute(
						"data-ground",
						band.classList.contains("band-ink") ? "ink" : "paper",
					);
					return;
				}
			}
		}

		function handleScroll() {
			if (!frameRequest) frameRequest = requestAnimationFrame(updateGround);
		}

		updateGround();
		window.addEventListener("scroll", handleScroll, { passive: true });
		window.addEventListener("resize", handleScroll);
		return () => {
			window.removeEventListener("scroll", handleScroll);
			window.removeEventListener("resize", handleScroll);
			cancelAnimationFrame(frameRequest);
		};
	}, []);

	return (
		<header className="site-header" ref={headerRef}>
			<a className="wordmark" href="#inicio" aria-label="Raphael Elias, início">
				RE
			</a>
			<nav aria-label="Navegação principal">
				{sectionLinks.map((link) => (
					<a key={link.href} href={link.href}>
						{link.label}
					</a>
				))}
			</nav>
		</header>
	);
}
