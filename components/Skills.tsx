import { resume } from "@/data/resume";
import Section from "./Section";

const icons = [
	"M5 3h2v2H5v2H3v2h2v2h2v2H5v-2H3V9H1V7h2V5h2zm6 0h-2v2h2v2h2v2h-2v2H9v2h2v-2h2V9h2V7h-2V5h-2z",
	"M7 0h2v3h4v2h2v8h-2v2H3v-2H1V5h2V3h4zM3 5v8h10V5zM5 7h2v3H5zm4 0h2v3H9z",
	"M1 2h14v12H1zm2 2v8h10V4zM4 5h2v2H4zm2 2h2v2H6zM4 9h2v2H4zm5 0h3v2H9z",
	"M1 1h6v6H1zm8 0h6v6H9zM1 9h6v6H1zm10 0h2v2h2v2h-2v2h-2v-2H9v-2h2z",
];

export default function Skills() {
	return (
		<Section id="skills" title="Technical skills">
			<div className="inventory frame">
				{resume.skills.map(({ category, items }, i) => (
					<div key={category}>
						<h3>
							<svg aria-hidden viewBox="0 0 16 16" fill="currentColor" fillRule="evenodd">
								<path d={icons[i]} />
							</svg>
							{category}
						</h3>
						<ul>
							{items.map((skill) => (
								<li key={skill}>{skill}</li>
							))}
						</ul>
					</div>
				))}
			</div>
		</Section>
	);
}
