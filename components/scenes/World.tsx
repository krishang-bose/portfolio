"use client";

import { useEffect, useRef } from "react";
import type { SceneName } from "./models";

export default function World({ scene }: { scene: SceneName }) {
	const ref = useRef<HTMLCanvasElement>(null);
	const hero = scene === "terminal";
	useEffect(() => {
		const canvas = ref.current;
		let active = true;
		let cleanup: (() => void) | undefined;
		import("./renderer")
			.then(({ mount }) => {
				if (active && canvas) {
					cleanup = mount(canvas, scene);
					if (!cleanup) canvas.dataset.ready = "fallback";
				}
			})
			.catch(() => {
				if (active && canvas) canvas.dataset.ready = "fallback";
			});
		return () => {
			active = false;
			cleanup?.();
		};
	}, [scene]);
	return (
		<canvas
			style={{ backgroundImage: `url(/scenes/${scene}.png)` }}
			ref={ref}
			aria-hidden
			width={hero ? 560 : 260}
			height={hero ? 440 : 260}
		/>
	);
}
