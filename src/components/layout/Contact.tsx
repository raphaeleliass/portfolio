import { ArrowUp } from "lucide-react";
import { Reveal, RevealItem, RevealList } from "../motion/reveal";
import MotionArrow from "../ui/motion-arrow";
import CopyEmailButton from "./copy-email-button";

const contactEmail = "raphaeleliass@outlook.com";

interface ContactPath {
	label: string;
	detail: string;
	href: string;
	opensNewTab: boolean;
}

// One row per audience: recruiters and companies each get their own way in.
const contactPaths: ContactPath[] = [
	{
		label: "Contratar para o time",
		detail: "Currículo no LinkedIn",
		href: "https://linkedin.com/in/raphaeleliass",
		opensNewTab: true,
	},
	{
		label: "Um app para sua empresa",
		detail: "Contar a ideia por email",
		href: `mailto:${contactEmail}?subject=${encodeURIComponent("Projeto de aplicativo")}`,
		opensNewTab: false,
	},
	{
		label: "Código no GitHub",
		detail: "raphaeleliass",
		href: "https://github.com/raphaeleliass",
		opensNewTab: true,
	},
];

export default function Contact() {
	return (
		<section
			id="contato"
			className="band band-ink contact"
			aria-labelledby="contact-title"
		>
			<Reveal as="h2" id="contact-title">
				Vamos conversar?
			</Reveal>
			<Reveal as="p" className="section-text" delay={0.08}>
				Se você procura alguém para o time, meu currículo está no LinkedIn. Se
				quer um aplicativo para a sua empresa, conte a ideia por email.
			</Reveal>
			<Reveal className="contact-email" delay={0.16}>
				<a className="contact-email-address" href={`mailto:${contactEmail}`}>
					{contactEmail}
				</a>
				<CopyEmailButton email={contactEmail} />
			</Reveal>
			<RevealList className="link-rows">
				{contactPaths.map((path) => (
					<RevealItem key={path.label}>
						<a
							href={path.href}
							{...(path.opensNewTab && {
								target: "_blank",
								rel: "noopener noreferrer",
							})}
						>
							<span className="row-title">{path.label}</span>
							<span className="row-meta">{path.detail}</span>
							<MotionArrow />
							{path.opensNewTab && <span className="sr-only"> (nova aba)</span>}
						</a>
					</RevealItem>
				))}
			</RevealList>
			<footer className="site-footer">
				<a href="#inicio">
					Voltar ao início <ArrowUp size={14} aria-hidden="true" />
				</a>
			</footer>
		</section>
	);
}
