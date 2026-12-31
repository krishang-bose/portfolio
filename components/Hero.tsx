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
		</section>
	);
}
