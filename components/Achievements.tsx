import Counter from "./Counter";
import { resume } from "@/data/resume";
import Section from "./Section";

export default function Achievements() {
	return (
		<Section id="achievements" title="Achievements">
			<ul className="results">
				{resume.achievements.map((item) => (
					<li key={item.title}>
						<span className="meta">{item.year || "Practice"}</span>
						<div>
							<h3>{item.title}</h3>
							<p>
								{item.profiles
									? item.profiles.map((profile) => (
											<a key={profile.url} className="mr-4" href={profile.url}>
												{profile.label} ↗
											</a>
										))
									: item.venue}
							</p>
						</div>
						<strong>
							<Counter text={item.detail} />
						</strong>
					</li>
				))}
			</ul>
		</Section>
	);
}
