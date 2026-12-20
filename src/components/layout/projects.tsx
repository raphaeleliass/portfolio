import MotionArrow from "../ui/motion-arrow";

const projectLinks = [
	{
		label: "Catálogo de apps",
		detail: "4 projetos",
		href: "https://apps.raphaelelias.dev",
	},
	{
		label: "MaqControl",
		detail: "Em desenvolvimento",
		href: "https://maq-control.vercel.app",
	},
];

export default function Projects() {
	return (
		<section
			id="projetos"
			className="band band-ink"
			aria-labelledby="projects-title"
		>
			<h2 id="projects-title">Projetos</h2>
			<p className="section-text">
				No catálogo estão o Fiscal de Bolso, que registra despesas pelo Telegram
				por texto ou áudio, e o Jornaleiro Bot, que entrega as notícias do dia.
				Em desenvolvimento: o MaqControl, para empresas de terraplanagem
				organizarem máquinas, operadores e jornadas.
			</p>
			<ul className="link-rows">
				{projectLinks.map((project) => (
					<li key={project.href}>
						<a href={project.href} target="_blank" rel="noopener noreferrer">
							<span className="row-title">{project.label}</span>
							<span className="row-meta">{project.detail}</span>
							<MotionArrow />
							<span className="sr-only"> (nova aba)</span>
						</a>
					</li>
				))}
			</ul>
		</section>
	);
}
