"use client";

import { type Target, useInView, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { type ReactNode, useRef } from "react";

// One deceleration curve for the whole page: arrivals settle instead of stopping.
export const softEase = [0.16, 1, 0.3, 1] as const;

// The name's rise is the opening moment. Anything already in view at load waits for it,
// so a section heading never arrives before the name.
const introLengthMs = 700;
const introEndsAtMs =
	typeof window === "undefined" ? 0 : performance.now() + introLengthMs;

function secondsUntilIntroEnds() {
	return Math.max(0, introEndsAtMs - performance.now()) / 1000;
}

const shownState: Target = { opacity: 1, y: 0, filter: "blur(0px)" };

// Supporting reveals stay quiet: a short fade and rise, no blur.
function useSupportingHiddenState(): Target {
	const prefersReducedMotion = useReducedMotion();
	return prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 };
}

const revealTags = {
	div: m.div,
	h2: m.h2,
	p: m.p,
	footer: m.footer,
} as const;

type RevealTag = keyof typeof revealTags;

interface RevealProps {
	children: ReactNode;
	as?: RevealTag;
	id?: string;
	className?: string;
	delay?: number;
}

// Elements carry data-reveal so the no-script fallback in the layout can show them.
export function Reveal({
	children,
	as = "div",
	id,
	className,
	delay = 0,
}: RevealProps) {
	// The tags share every prop used here, so the div signature stands in for all of them.
	const MotionTag = revealTags[as] as typeof m.div;
	const elementRef = useRef<HTMLDivElement>(null);
	const isInView = useInView(elementRef, { once: true, amount: 0.3 });
	const hiddenState = useSupportingHiddenState();

	return (
		<MotionTag
			ref={elementRef}
			data-reveal
			id={id}
			className={className}
			initial={hiddenState}
			animate={isInView ? shownState : hiddenState}
			transition={{
				duration: 0.55,
				ease: softEase,
				delay: delay + (isInView ? secondsUntilIntroEnds() : 0),
			}}
		>
			{children}
		</MotionTag>
	);
}

// The hero's summary is part of the opening sequence, so it keeps the softer blur-in.
export function IntroReveal({
	children,
	className,
	delay = 0,
}: {
	children: ReactNode;
	className?: string;
	delay?: number;
}) {
	const prefersReducedMotion = useReducedMotion();
	const hiddenState: Target = prefersReducedMotion
		? { opacity: 0 }
		: { opacity: 0, y: 18, filter: "blur(6px)" };

	return (
		<m.div
			data-reveal
			className={className}
			initial={hiddenState}
			animate={shownState}
			transition={{ duration: 0.8, ease: softEase, delay }}
		>
			{children}
		</m.div>
	);
}

// The name rises through its line's mask; the line wrapper clips it.
export function MaskedLine({
	children,
	delay = 0,
}: {
	children: ReactNode;
	delay?: number;
}) {
	return (
		<m.span
			data-reveal
			initial={{ y: "105%" }}
			animate={{ y: "0%" }}
			transition={{ duration: 1.1, ease: softEase, delay }}
		>
			{children}
		</m.span>
	);
}

const rowStaggerSeconds = 0.07;

const listTags = { ul: m.ul, ol: m.ol, dl: m.dl } as const;
const itemTags = { li: m.li, div: m.div } as const;

// Rows arrive one after another, once, when the list scrolls into view.
export function RevealList({
	children,
	as = "ul",
	className,
}: {
	children: ReactNode;
	as?: keyof typeof listTags;
	className?: string;
}) {
	const MotionList = listTags[as] as typeof m.ul;
	const listRef = useRef<HTMLUListElement>(null);
	const isInView = useInView(listRef, { once: true, amount: 0.2 });

	return (
		<MotionList
			ref={listRef}
			className={className}
			initial="hidden"
			animate={isInView ? "shown" : "hidden"}
			variants={{
				hidden: {},
				shown: {
					transition: {
						staggerChildren: rowStaggerSeconds,
						delayChildren: 0.05 + secondsUntilIntroEnds(),
					},
				},
			}}
		>
			{children}
		</MotionList>
	);
}

export function RevealItem({
	children,
	as = "li",
}: {
	children: ReactNode;
	as?: keyof typeof itemTags;
}) {
	const MotionItem = itemTags[as] as typeof m.li;
	const hiddenState = useSupportingHiddenState();

	return (
		<MotionItem
			data-reveal
			variants={{
				hidden: hiddenState,
				shown: {
					...shownState,
					transition: { duration: 0.55, ease: softEase },
				},
			}}
		>
			{children}
		</MotionItem>
	);
}
