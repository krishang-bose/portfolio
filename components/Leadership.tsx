import { resume } from "@/data/resume";
import { Milestone } from "./Section";

export default function Leadership() {
	return (
		<div id="leadership">
			<h3>Leadership</h3>
			<ol className="timeline">
				{resume.leadership.map((item) => (
					<Milestone key={item.org} date={item.duration} label={item.org} title={item.role}>
						<p>{item.description}</p>
					</Milestone>
				))}
			</ol>
		</div>
	);
}
