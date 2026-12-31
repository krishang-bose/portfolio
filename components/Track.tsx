"use client";

import { useEffect, useRef } from "react";

export default function Track() {
	const ref = useRef<HTMLSpanElement>(null);
	useEffect(() => {
		const track = ref.current!;
		const row = track.parentElement!;
		let frame = 0;
		let pointer: number | undefined;
		function draw() {
			frame = 0;
			const rect = track.getBoundingClientRect();
			if (pointer !== undefined)
				track.style.setProperty(
					"--cursor",
					Math.max(0, Math.min(rect.height, pointer - rect.top)) + "px",
				);
			const progress = Math.max(0, Math.min(1, (innerHeight * 0.54 - rect.top) / rect.height));
			track.style.setProperty("--progress", String(progress));
			row.dataset.checked = String(progress > 0);
			row.dataset.current = String(progress > 0 && progress < 1);
		}
		function update() {
			if (!frame) frame = requestAnimationFrame(draw);
		}
		function follow(event: PointerEvent) {
			if (event.pointerType !== "mouse") return;
			pointer = event.clientY;
			update();
		}
		function leave() {
			pointer = undefined;
			track.style.removeProperty("--cursor");
		}
		const resize = new ResizeObserver(update);
		resize.observe(document.body);
		row.addEventListener("pointermove", follow);
		row.addEventListener("pointerleave", leave);
		window.addEventListener("scroll", update, { passive: true });
		window.addEventListener("resize", update);
		draw();
		return () => {
			resize.disconnect();
			cancelAnimationFrame(frame);
			row.removeEventListener("pointermove", follow);
			row.removeEventListener("pointerleave", leave);
			window.removeEventListener("scroll", update);
			window.removeEventListener("resize", update);
		};
	}, []);
	return (
		<span ref={ref} aria-hidden className="track">
			<i />
		</span>
	);
}
