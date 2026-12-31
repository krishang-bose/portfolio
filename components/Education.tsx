import { resume } from "@/data/resume";
import Section from "./Section";

export default function Education() {
	return (
		<Section id="education" title="Education">
			<div className="schools">
				{resume.education.map((edu) => (
					<div className="frame" key={edu.institution}>
						<div className="meta">
							{edu.duration} · {edu.location}
						</div>
						<h3>{edu.institution}</h3>
						<p>{edu.degree}</p>
						<strong>
							{edu.badge} · {edu.result}
						</strong>
					</div>
				))}
			</div>
		</Section>
	);
}
