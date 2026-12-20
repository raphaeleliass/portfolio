"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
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
		<Button type="button" size="lg" onClick={handleCopyClick}>
			{copyStatus === "copied" ? (
				<Check aria-hidden="true" />
			) : (
				<Copy aria-hidden="true" />
			)}
			<span aria-live="polite">{copyStatusLabels[copyStatus]}</span>
		</Button>
	);
}
