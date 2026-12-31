import Leadership from "./Leadership";
import { resume } from "@/data/resume";
import Section, { Milestone } from "./Section";

export default function Experience() {
	return (
		<Section id="experience" title="Experience">
			<ol className="timeline">
				{resume.experience.map((job) => (
					<Milestone
						key={job.company}
						title={job.role}
						label={job.company + " · " + job.location}
						date={job.duration}
					>
						{job.bullets.map((text) => (
							<p key={text}>{text}</p>
						))}
						<div className="meta">{job.stack.join(" / ")}</div>
					</Milestone>
				))}
			</ol>
			<Leadership />
		</Section>
	);
}
