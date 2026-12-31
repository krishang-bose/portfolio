"use client";

import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { resume } from "@/data/resume";
import { useTheme } from "@/context/ThemeContext";

export default function NavBar() {
	const { theme, toggle } = useTheme();
	const [offerContact, setOfferContact] = useState(false);
	useEffect(() => {
		const projects = document.getElementById("projects")!;
		const contact = document.getElementById("contact")!;
		const observer = new IntersectionObserver(() => {
			setOfferContact(
				projects.getBoundingClientRect().bottom <= 0 &&
					contact.getBoundingClientRect().top >= innerHeight,
			);
		});
		observer.observe(projects);
		observer.observe(contact);
		return () => observer.disconnect();
	}, []);

	function reveal(button: HTMLButtonElement) {
		if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
			toggle();
			return;
		}
		const { left, top, width, height } = button.getBoundingClientRect();
		const x = left + width / 2,
			y = top + height / 2;
		const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
		const change = document.startViewTransition(() => flushSync(toggle));
		change.ready.then(
			() => {
				document.documentElement.animate(
					{ clipPath: [0, radius].map((r) => `circle(${r}px at ${x}px ${y}px)`) },
					{
						duration: 600,
						easing: "cubic-bezier(.4,0,.2,1)",
						pseudoElement: "::view-transition-new(root)",
					},
				);
			},
			() => {},
		);
	}
	return (
		<>
			<header className="mast">
				<a className="brand" href="#hero" aria-label="Krishang Bose home">
					KB
				</a>
				<nav>
					<a href="#projects">Work</a>
					<a href="#about">About</a>
					<a
						className="contact-action"
						data-active={offerContact}
						href={offerContact ? "mailto:" + resume.contact.email : "#contact"}
					>
						{offerContact ? "Email me ↗" : "Contact ↗"}
					</a>
				</nav>
			</header>
			<button
				className="theme-float"
				type="button"
				role="switch"
				aria-label="Dark mode"
				title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
				aria-checked={theme === "dark"}
				onClick={(event) => reveal(event.currentTarget)}
			>
				{theme === "dark" ? (
					<svg viewBox="0 0 24 24" aria-hidden>
						<path d="M11 0h2v4h-2zM11 20h2v4h-2zM0 11h4v2H0zM20 11h4v2h-4zM3 3h2v2H3zM19 3h2v2h-2zM3 19h2v2H3zM19 19h2v2h-2z" />
						<path d="M9 6h6v2h2v2h1v5h-2v2h-2v1H9v-2H7v-2H6V9h2V8h1z" />
					</svg>
				) : (
					<svg viewBox="0 0 24 24" aria-hidden>
						<path d="M7 2h7v1h3v2h2v3h2v8h-2v3h-2v2h-3v1H7v-2h3v-2h2v-2h2V8h-2V6h-2V4H7z" />
					</svg>
				)}
			</button>
		</>
	);
}
