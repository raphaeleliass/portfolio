import { Reveal, RevealItem, RevealList } from "../motion/reveal";

const trajectoryEntries = [
	{
		period: "Hoje",
		title: "Produtos próprios e soluções para empresas",
		text: "Desenvolvo meus próprios SaaS, a caminho da produção, e crio aplicativos para empresas. Cuido do produto por inteiro: interface, API e banco de dados.",
	},
	{
		period: "Formação",
		title: "Análise e Desenvolvimento de Sistemas",
		text: "Graduação concluída, iniciada em 2022 para aprofundar meus conhecimentos em desenvolvimento de software.",
	},
	{
		period: "O início",
		title: "Primeiros estudos",
		text: "Comecei a estudar programação na adolescência, por curiosidade.",
	},
];

export default function Timeline() {
	return (
		<section
			id="trajetoria"
			className="band"
			aria-labelledby="trajectory-title"
		>
			<Reveal as="h2" id="trajectory-title">
				Trajetória
			</Reveal>
			<RevealList as="ol" className="entry-list">
				{trajectoryEntries.map((entry) => (
					<RevealItem key={entry.period}>
						<span className="row-meta">{entry.period}</span>
						<div>
							<h3>{entry.title}</h3>
							<p>{entry.text}</p>
						</div>
					</RevealItem>
				))}
			</RevealList>
		</section>
	);
}
