import { resume } from "@/data/resume";

const { result } = resume.research[0];
const previews = {
	quantum: {
		label: `${result.algorithm} at ${result.snr} dB`,
		summary: result.comparison + ".",
	},
	mail: {
		label: "Startup outreach",
		summary: "Find a company, identify the right contact and draft a personal introduction.",
	},
	pot: {
		label: "Smart kitchen",
		summary: "Search recipes in English or Hindi and find nearby grocery stores.",
	},
};

export default function ProjectPreview({ scene }: { scene: keyof typeof previews }) {
	const { label, summary } = previews[scene];
	return (
		<span className="preview">
			<span className="preview-label">{label}</span>
			{scene === "quantum" && (
				<span className="metric">
					{result.throughput} <small>bits/s/Hz</small>
				</span>
			)}
			{scene === "mail" && (
				<svg viewBox="0 0 200 70" aria-hidden>
					<path
						d="M100 18V32H32V50M100 32H168V50M100 32V50"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
					/>
					<path
						d="M73 2h54v17H73zM12 49h40v17H12zM80 49h40v17H80zM148 49h40v17h-40z"
						fill="currentColor"
					/>
				</svg>
			)}
			{scene === "pot" && (
				<span className="metric">
					Hackathon <small>winner</small>
				</span>
			)}
			<span>{summary}</span>
		</span>
	);
}
