import Track from "./Track";
import type { ReactNode } from "react";

export default function Section({
	id,
	title,
	children,
}: {
	id: string;
	title: string;
	children: ReactNode;
}) {
	return (
		<section className="chapter" id={id} aria-labelledby={id + "-title"}>
			<h2 id={id + "-title"}>{title}</h2>
			{children}
		</section>
	);
}

export function Milestone({
	date,
	label,
	title,
	children,
}: {
	date: string;
	label: string;
	title: string;
	children: ReactNode;
}) {
	return (
		<li>
			<Track />
			<div className="when">{date}</div>
			<div>
				<h3>{title}</h3>
				<strong>{label}</strong>
				{children}
			</div>
		</li>
	);
}
