"use client";

import { useEffect, useRef } from "react";

export default function ScrollProgress() {
	const barRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const bar = barRef.current;
		if (!bar) return;

		const onScroll = () => {
			const scrollTop = window.scrollY;
			const docHeight = document.documentElement.scrollHeight - window.innerHeight;
			const progress = docHeight > 0 ? scrollTop / docHeight : 0;
			bar.style.transform = `scaleX(${Math.max(0, Math.min(1, progress))})`;
		};

		const observer = new ResizeObserver(onScroll);
		observer.observe(document.body);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll);
		return () => {
			observer.disconnect();
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
		};
	}, []);

	return <div ref={barRef} className="scroll-progress" aria-hidden />;
}
