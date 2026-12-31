"use client";

import { useEffect, useRef } from "react";

export default function Rocket() {
	const ref = useRef<HTMLAnchorElement>(null);
	useEffect(() => {
		const link = ref.current!;
		const hero = document.getElementById("hero")!;
		const reduced = matchMedia("(prefers-reduced-motion: reduce)");
		let frame = 0;
		let previous = window.scrollY;
		function fly() {
			frame = 0;
			const height = document.documentElement.clientHeight;
			const max = Math.max(1, document.documentElement.scrollHeight - height);
			const scroll = Math.min(max, Math.max(0, window.scrollY));
			const margin = hero.getBoundingClientRect().left;
			const progress = reduced.matches ? 0.5 : scroll / max;
			const wiggle = reduced.matches ? 0 : 0.65 * Math.sin(scroll / 128) + 0.35 * Math.sin(scroll / 57);
			const x = margin / 2 + wiggle * Math.min(26, margin * 0.15);
			const y = 112 + progress * Math.max(0, height - 196);

			if (reduced.matches || scroll !== previous) {
				link.style.setProperty("--direction", !reduced.matches && scroll > previous ? "-1" : "1");
			}
			previous = scroll;
			link.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
		}
		function update() {
			if (!frame) frame = requestAnimationFrame(fly);
		}
		const observer = new ResizeObserver(update);
		observer.observe(document.body);
		window.addEventListener("scroll", update, { passive: true });
		window.addEventListener("resize", update);
		reduced.addEventListener("change", update);
		fly();
		return () => {
			cancelAnimationFrame(frame);
			observer.disconnect();
			window.removeEventListener("scroll", update);
			window.removeEventListener("resize", update);
			reduced.removeEventListener("change", update);
		};
	}, []);
	return (
		<a ref={ref} className="rocket" href="#hero" title="Back to top" aria-label="Back to top">
			<svg aria-hidden viewBox="0 0 20 26" shapeRendering="crispEdges">
				<path
					fill="currentColor"
					d="M9 0h2v2h2v3h2v8h2v2h2v6h-3v-2h-3v2H7v-2H4v2H1v-6h2v-2h2V5h2V2h2z"
				/>
				<path fill="var(--clr-bg)" d="M9 5h2v1h2v10H7V6h2zM8 18h4v1H8z" />
				<path fill="currentColor" d="M9 8h2v1h1v2h-1v1H9v-1H8V9h1zM8 22h4v2h-1v2H9v-2H8z" />
			</svg>
		</a>
	);
}
