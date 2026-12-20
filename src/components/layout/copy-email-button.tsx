"use client";

import { Check, Copy } from "lucide-react";
import { AnimatePresence, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useState } from "react";
import { softEase } from "../motion/reveal";
import { Button } from "../ui/button";

type CopyStatus = "idle" | "copied" | "failed";

const copyStatusLabels: Record<CopyStatus, string> = {
	idle: "Copiar email",
	copied: "Copiado",
	failed: "Não foi possível copiar",
};

const statusResetDelayMs = 2500;

// A mailto link does nothing on machines without a mail client, so copying is the dependable path.
export default function CopyEmailButton({ email }: { email: string }) {
	const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");
	const prefersReducedMotion = useReducedMotion();
	const labelTravel = prefersReducedMotion ? "0%" : "110%";

	useEffect(() => {
		if (copyStatus === "idle") return;
		const resetTimer = setTimeout(
			() => setCopyStatus("idle"),
			statusResetDelayMs,
		);
		return () => clearTimeout(resetTimer);
	}, [copyStatus]);

	async function handleCopyClick() {
		try {
			await navigator.clipboard.writeText(email);
			setCopyStatus("copied");
		} catch {
			setCopyStatus("failed");
		}
	}

	return (
		<Button
			type="button"
			size="lg"
			className="relative overflow-hidden"
			onClick={handleCopyClick}
		>
			<span className="sr-only" aria-live="polite">
				{copyStatusLabels[copyStatus]}
			</span>
			{/* Labels share one grid cell sized by the idle label, so the pill keeps its width
			    while the new label slides up as the old one leaves. */}
			<span className="grid" aria-hidden="true">
				<span className="invisible inline-flex items-center gap-2 [grid-area:1/1]">
					<Copy />
					{copyStatusLabels.idle}
				</span>
				<AnimatePresence
					initial={false}
					mode={prefersReducedMotion ? "wait" : "sync"}
				>
					<m.span
						key={copyStatus}
						className="inline-flex items-center justify-center gap-2 [grid-area:1/1]"
						initial={{ y: labelTravel, opacity: 0 }}
						animate={{ y: "0%", opacity: 1 }}
						exit={{
							y: prefersReducedMotion ? "0%" : "-110%",
							opacity: 0,
						}}
						transition={{
							duration: prefersReducedMotion ? 0.14 : 0.28,
							ease: softEase,
						}}
					>
						{copyStatus === "copied" ? <Check /> : <Copy />}
						{copyStatusLabels[copyStatus]}
					</m.span>
				</AnimatePresence>
			</span>
		</Button>
	);
}
