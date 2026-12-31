"use client";

import { useEffect, useRef } from "react";

export default function Counter({ text }: { text: string }) {
	const number = useRef<HTMLSpanElement>(null);
	useEffect(() => {
		const el = number.current!;
		const match = /\d+(?:\.\d+)?(?!\d|st|nd|rd|th)/.exec(text);
		const reduced = matchMedia("(prefers-reduced-motion: reduce)");
		if (!match || reduced.matches) return;
		const value = match[0];
		const digits = value.split(".")[1]?.length ?? 0;
		let frame = 0;
		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				observer.disconnect();
				const start = performance.now();
				function update(now: number) {
					const t = Math.min(1, Math.max(0, (now - start) / 820));
					if (t === 1 || reduced.matches) {
						el.textContent = text;
						return;
					}
					const count = (Number(value) * (1 - (1 - t) ** 3)).toFixed(digits);
					el.textContent = text.replace(value, count);
					frame = requestAnimationFrame(update);
				}
				frame = requestAnimationFrame(update);
			},
			{ threshold: 0.65 },
		);
		observer.observe(el);
		return () => {
			observer.disconnect();
			cancelAnimationFrame(frame);
		};
	}, [text]);
	return (
		<span className="counter">
			<span className="sr-only">{text}</span>
			<span aria-hidden ref={number}>
				{text}
			</span>
		</span>
	);
}
