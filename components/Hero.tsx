import Sky from "./Sky";
import { ArrowDown } from "lucide-react";
import { resume } from "@/data/resume";
import World from "./scenes/World";

export default function Hero() {
	return (
		<section id="hero">
			<Sky />
			<div className="intro">
				<h1>{resume.name}</h1>
				<p>
					Full-stack developer &amp; AI builder
					<br />
					Exploring quantum computing
				</p>
				<a href="#projects">
					View work <ArrowDown aria-hidden />
				</a>
			</div>
			<World scene="terminal" />
			<div className="boot-screen" role="status">
				<div>
					<svg
						viewBox="0 0 36 32"
						width="90"
						aria-hidden
						shapeRendering="crispEdges"
						fill="currentColor"
					>
						<path
							fillRule="evenodd"
							d="M5 1h26v2h2v21H3V3h2zM6 4v14h24V4zM22 20v2h7v-2zM4 26h28v2h3v3H1v-3h3z"
						/>
						<path d="M10 7h2v2h2v2h2v2h-2v2h-2v1h-2v-2h2v-2h1v-1h-1v-1h-2zM18 14h7v2h-7z" />
					</svg>
					<span>Loading portfolio</span>
				</div>
			</div>
		</section>
	);
}
