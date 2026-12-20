import { IntroReveal, MaskedLine } from "../motion/reveal";
import { Button } from "../ui/button";
import MotionArrow from "../ui/motion-arrow";

export default function About() {
	return (
		<section id="inicio" className="band hero" aria-labelledby="hero-title">
			<h1 id="hero-title">
				<span className="title-line">
					<MaskedLine delay={0.1}>Raphael</MaskedLine>
				</span>
				<span className="title-line">
					<MaskedLine delay={0.22}>Elias</MaskedLine>
				</span>
			</h1>
			<IntroReveal className="hero-summary" delay={0.55}>
				<p>
					Desenvolvedor full-stack. Crio produtos SaaS próprios e desenvolvo
					aplicações para empresas, da interface ao banco de dados.
				</p>
				<div className="hero-actions">
					<Button asChild size="lg">
						<a href="#contato">Entrar em contato</a>
					</Button>
					<Button asChild variant="outline" size="lg">
						<a
							href="https://apps.raphaelelias.dev"
							target="_blank"
							rel="noopener noreferrer"
						>
							Ver apps <MotionArrow />
							<span className="sr-only"> (nova aba)</span>
						</a>
					</Button>
				</div>
			</IntroReveal>
		</section>
	);
}
