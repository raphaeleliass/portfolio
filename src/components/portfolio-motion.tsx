"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { type ReactNode, useRef } from "react";

gsap.registerPlugin(useGSAP);

// The page has one authored moment: the name rises into place on first load.
// Nothing else animates in, so the actions are usable from the first frame.
export default function PortfolioMotion({ children }: { children: ReactNode }) {
	const scope = useRef<HTMLDivElement>(null);

	useGSAP(
		() => {
			const media = gsap.matchMedia();
			media.add("(prefers-reduced-motion: no-preference)", () => {
				const isHeroInView = window.scrollY < window.innerHeight * 0.5;
				if (!isHeroInView) return;
				gsap.from(".title-line > span", {
					yPercent: 105,
					duration: 1.1,
					ease: "expo.out",
					stagger: 0.12,
					clearProps: "transform",
				});
			});
			return () => media.revert();
		},
		{ scope },
	);

	return (
		<div ref={scope} className="motion-scope">
			{children}
		</div>
	);
}
