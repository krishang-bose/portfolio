"use client";

import { useEffect, useRef, useState } from "react";
import { resume } from "@/data/resume";

const links = [
	"Work",
	"Research",
	"Skills",
	"Experience",
	"Leadership",
	"Education",
	"Achievements",
	"About",
	"Contact",
	"Copy email",
];

export default function QuickLinks() {
	const dialog = useRef<HTMLDialogElement>(null);
	const [query, setQuery] = useState("");
	const [status, setStatus] = useState("");
	const matches = links.filter((label) => label.toLowerCase().includes(query.trim().toLowerCase()));
	useEffect(() => {
		function open(event: KeyboardEvent) {
			if (
				event.key !== "/" ||
				event.metaKey ||
				event.ctrlKey ||
				event.altKey ||
				event.repeat ||
				document.querySelector("dialog[open]")
			)
				return;
			if (
				event.target instanceof HTMLElement &&
				event.target.closest("input,textarea,[contenteditable]")
			)
				return;
			event.preventDefault();
			dialog.current?.showModal();
		}
		document.addEventListener("keydown", open);
		return () => document.removeEventListener("keydown", open);
	}, []);
	async function select(label: string) {
		if (label === "Copy email") {
			try {
				await navigator.clipboard.writeText(resume.contact.email);
				setStatus("Email copied");
			} catch {
				setStatus(resume.contact.email);
			}
			return;
		}
		const target = document.getElementById(label === "Work" ? "projects" : label.toLowerCase());
		if (!target) return;
		dialog.current?.close();
		const heading = target.querySelector("h2,h3") as HTMLElement | null;
		const focus = heading ?? target;
		focus.tabIndex = -1;
		focus.focus({ preventScroll: true });
		target.scrollIntoView({ block: "start" });
	}
	return (
		<>
			<button
				className="shortcut"
				type="button"
				aria-haspopup="dialog"
				aria-keyshortcuts="/"
				onClick={() => dialog.current?.showModal()}
			>
				Quick links <kbd>/</kbd>
			</button>
			<dialog
				className="quick"
				ref={dialog}
				aria-label="Quick links"
				onClose={() => {
					setStatus("");
					setQuery("");
				}}
				onClick={(e) => {
					if (e.target === dialog.current) dialog.current?.close();
				}}
			>
				<form
					className="frame"
					onSubmit={(e) => {
						e.preventDefault();
						if (matches.length) select(matches[0]);
					}}
				>
					<div>
						<span aria-hidden>&gt;_</span>
						<input
							aria-label="Search sections or copy email"
							placeholder="Jump to a section…"
							value={query}
							onChange={(e) => {
								setQuery(e.target.value);
								setStatus("");
							}}
						/>
						<button type="button" aria-label="Close" onClick={() => dialog.current?.close()}>
							×
						</button>
					</div>
					{matches.map((label) => (
						<button key={label} type="button" onClick={() => select(label)}>
							{label} ↗
						</button>
					))}
					<output>{status || (!matches.length && "No matches")}</output>
				</form>
			</dialog>
		</>
	);
}
