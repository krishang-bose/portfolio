"use client";

import { useRef } from "react";
import { resume } from "@/data/resume";
import ProjectPreview from "./ProjectPreview";
import World from "./scenes/World";

const [hail, chefMate] = resume.projects;
const [paper] = resume.research;
const selected = [
	{
		scene: "quantum",
		name: "Quantum research – " + paper.title,
		year: paper.year,
		tags: [paper.affiliation, paper.status],
		links: [paper.link],
		bullets: paper.bullets,
		stack: ["Python", "Qiskit", "QAOA", "QDDPG", "QPPO"],
	},
	{ ...hail, scene: "mail" },
	{ ...chefMate, scene: "pot" },
] as const;

function Project({ project }: { project: (typeof selected)[number] }) {
	const dialog = useRef<HTMLDialogElement>(null);
	const [name, description] = project.name.split(" – ");
	return (
		<div>
			<button
				className="tile"
				type="button"
				aria-label={name}
				aria-haspopup="dialog"
				onClick={() => dialog.current?.showModal()}
			>
				<span className="preview-slot" aria-hidden>
					<World scene={project.scene} />
					<ProjectPreview scene={project.scene} />
				</span>
				{name}
			</button>
			<dialog
				ref={dialog}
				aria-labelledby={project.scene}
				onClick={(e) => {
					if (e.target === dialog.current) dialog.current.close();
				}}
			>
				<article className="frame">
					<button
						className="close"
						type="button"
						aria-label="Close"
						onClick={() => dialog.current?.close()}
					>
						×
					</button>
					<h3 id={project.scene}>{name}</h3>
					<strong>
						{description} · {project.year}
					</strong>
					<ProjectPreview scene={project.scene} />
					<p className="meta">{project.tags.join(" · ")}</p>
					{project.links.map((link) => (
						<a key={link.url} href={link.url} target="_blank" rel="noreferrer">
							{link.label} ↗
						</a>
					))}
					{project.bullets.map((text) => (
						<p key={text}>{text}</p>
					))}
					<footer className="meta">{project.stack.join(" / ")}</footer>
				</article>
			</dialog>
		</div>
	);
}

export default function Projects() {
	return (
		<section id="projects">
			<h2>Selected work</h2>
			<div className="tiles">
				{selected.map((project) => (
					<Project key={project.name} project={project} />
				))}
			</div>
		</section>
	);
}
