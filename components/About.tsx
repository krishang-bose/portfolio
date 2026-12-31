import Counter from "./Counter";
import { resume } from "@/data/resume";
import Section from "./Section";

export default function About() {
	return (
		<Section id="about" title="About me">
			<div className="bio">
				<p>
					{resume.intro.map(({ text, highlight }) =>
						highlight ? <strong key={text}>{text}</strong> : text,
					)}
				</p>
				<dl className="frame">
					{resume.stats.map((stat) => (
						<div key={stat.label}>
							<dt>{stat.label}</dt>
							<dd>
								<b>{/^\d{4}$/.test(stat.value) ? stat.value : <Counter text={stat.value} />}</b>
								{stat.sub}
							</dd>
						</div>
					))}
				</dl>
			</div>
			<p className="interests">{resume.interests.map((item) => item.label).join(" · ")}</p>
		</Section>
	);
}
