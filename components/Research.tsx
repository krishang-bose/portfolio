import { resume } from "@/data/resume";
import Section from "./Section";

export default function Research() {
	return (
		<Section id="research" title="Research">
			{resume.research.map((paper) => (
				<div className="paper frame" key={paper.title}>
					<div>
						<div className="meta">
							{paper.affiliation} · {paper.year}
						</div>
						<h3>{paper.title}</h3>
						<p>{paper.status}</p>
					</div>
					<div>
						<p>
							I compared three beamforming algorithms for moving vehicles. At {paper.result.snr} dB,{" "}
							{paper.result.algorithm} led with {paper.result.throughput} bits/s/Hz,{" "}
							{paper.result.comparison}.
						</p>
						<a href={paper.link.url}>{paper.link.label} ↗</a>
					</div>
					<details>
						<summary>Methods and results</summary>
						{paper.bullets.map((text) => (
							<p key={text}>{text}</p>
						))}
					</details>
				</div>
			))}
		</Section>
	);
}
