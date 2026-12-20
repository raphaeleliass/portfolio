const sectionLinks = [
	{ href: "#projetos", label: "Projetos" },
	{ href: "#trajetoria", label: "Trajetória" },
	{ href: "#sobre", label: "Sobre" },
	{ href: "#artigos", label: "Blog" },
	{ href: "#contato", label: "Contato" },
];

// Blending by difference keeps the header readable over both white and black bands.
export default function FloatingMenu() {
	return (
		<header className="site-header">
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
