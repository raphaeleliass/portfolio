import { ArrowUp } from "lucide-react";
import { Button } from "../ui/button";
import MotionArrow from "../ui/motion-arrow";

const contactEmail = "raphaeleliass@outlook.com";

const profileLinks = [
	{ label: "LinkedIn", href: "https://linkedin.com/in/raphaeleliass" },
	{ label: "GitHub", href: "https://github.com/raphaeleliass" },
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
				Para uma vaga de desenvolvimento ou para criar um aplicativo para a sua
				empresa, me chame por email ou pelo LinkedIn.
			</p>
			<div className="hero-actions">
				<Button asChild size="lg">
					<a href={`mailto:${contactEmail}`}>Enviar um email</a>
				</Button>
				{profileLinks.map((profile) => (
					<Button asChild variant="outline" size="lg" key={profile.href}>
						<a href={profile.href} target="_blank" rel="noopener noreferrer">
							{profile.label} <MotionArrow />
							<span className="sr-only"> (nova aba)</span>
						</a>
					</Button>
				))}
			</div>
			<footer className="site-footer">
				<a href={`mailto:${contactEmail}`}>{contactEmail}</a>
				<a href="#inicio">
					Voltar ao início <ArrowUp size={14} aria-hidden="true" />
				</a>
			</footer>
		</section>
	);
}
