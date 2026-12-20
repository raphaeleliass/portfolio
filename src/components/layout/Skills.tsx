import Image from "next/image";
import { technologyGroups } from "@/data";

export default function Skills() {
	return (
		<section id="sobre" className="band band-ink" aria-labelledby="about-title">
			<div className="about-lead">
				<Image
					src="https://github.com/raphaeleliass.png"
					alt="Raphael Elias"
					width={160}
					height={160}
					className="portrait"
				/>
				<div>
					<h2 id="about-title">Sobre</h2>
					<p className="section-text">
						Gosto de trabalhar nas diferentes partes de uma aplicação e entender
						como cada escolha afeta quem vai usá-la. Quero aprofundar minha
						prática full-stack e fazer parte de uma equipe de desenvolvimento.
					</p>
				</div>
			</div>
			<h3 className="sr-only">Tecnologias que uso</h3>
			<dl className="technology-groups">
				{technologyGroups.map((group) => (
					<div key={group.title}>
						<dt className="row-meta">{group.title}</dt>
						<dd>{group.technologies.join(", ")}</dd>
					</div>
				))}
			</dl>
		</section>
	);
}
