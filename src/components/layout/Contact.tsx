import { ArrowUp } from "lucide-react";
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
			<h2 id="contact-title">Vamos conversar?</h2>
			<p className="section-text">
				Se você procura alguém para o time, meu currículo está no LinkedIn. Se
				quer um aplicativo para a sua empresa, conte a ideia por email.
			</p>
			<div className="contact-email">
				<a className="contact-email-address" href={`mailto:${contactEmail}`}>
					{contactEmail}
				</a>
				<CopyEmailButton email={contactEmail} />
			</div>
			<ul className="link-rows">
				{contactPaths.map((path) => (
					<li key={path.label}>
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
					</li>
				))}
			</ul>
			<footer className="site-footer">
				<a href="#inicio">
					Voltar ao início <ArrowUp size={14} aria-hidden="true" />
				</a>
			</footer>
		</section>
	);
}
