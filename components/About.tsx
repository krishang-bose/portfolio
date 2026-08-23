"use client";

import { BlurFade } from "@/components/ui/blur-fade";
import Section from "./Section";
import { resume } from "@/data/resume";

const HIGHLIGHT_COLOR = {
	green: "var(--neon-green)",
	cyan: "var(--neon-cyan)",
};

export default function About() {
	return (
		<Section id="about" number="09" title="About Me">
			{/* Merged bio card */}
			<BlurFade delay={0.05} inView>
				<div
					className="rounded-[12px] p-6 mb-6 border"
					style={{
						background: "var(--clr-surface)",
						borderColor: "var(--clr-border)",
					}}
				>
					<p
						className="text-[0.92rem] leading-[1.9] tracking-[0.01em] whitespace-pre-line"
						style={{ color: "var(--clr-secondary)" }}
					>
						{resume.intro.map((seg, i) =>
							seg.highlight ? (
								<span
									key={i}
									style={{
										color: HIGHLIGHT_COLOR[seg.highlight],
										fontWeight: 600,
									}}
								>
									{seg.text}
								</span>
							) : (
								<span key={i}>{seg.text}</span>
							)
						)}
					</p>
				</div>
			</BlurFade>

			{/* Stats row */}
			<BlurFade delay={0.1} inView>
				<div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
					{resume.stats.map((s) => (
						<div
							key={s.label}
							role="img"
							aria-label={`${s.value} ${s.label}`}
							className="rounded-[10px] p-4 flex flex-col gap-[0.2rem] border transition-all duration-200"
							style={{
								background: "var(--clr-surface)",
								borderColor: "var(--clr-border)",
							}}
							onMouseEnter={(e) => {
								const el = e.currentTarget as HTMLElement;
								el.style.borderColor = "var(--neon-green)";
								el.style.boxShadow = "0 0 16px var(--glow-green)";
							}}
							onMouseLeave={(e) => {
								const el = e.currentTarget as HTMLElement;
								el.style.borderColor = "var(--clr-border)";
								el.style.boxShadow = "";
							}}
						>
							<span
								className="font-mono text-[1.6rem] font-bold tracking-[-0.03em] leading-none"
								style={{
									color: "var(--neon-green)",
									textShadow: "0 0 12px var(--glow-green)",
								}}
							>
								{s.value}
							</span>
							<span
								className="font-semibold text-[0.78rem] leading-tight mt-1"
								style={{ color: "var(--clr-text)" }}
							>
								{s.label}
							</span>
							<span
								className="font-mono text-[0.62rem] tracking-[0.06em]"
								style={{ color: "var(--clr-muted)" }}
							>
								{s.sub}
							</span>
						</div>
					))}
				</div>
			</BlurFade>

			{/* Interests */}
			<BlurFade delay={0.15} inView>
				<div
					className="rounded-[12px] p-5 border"
					style={{
						background: "var(--clr-surface)",
						borderColor: "var(--clr-border)",
					}}
				>
					<p
						className="font-mono text-[0.63rem] tracking-[0.14em] uppercase mb-4"
						style={{ color: "var(--clr-muted)" }}
					>
						Interests &amp; hobbies
					</p>
					<div className="flex flex-wrap gap-2">
						{resume.interests.map((item) => (
							<div
								key={item.label}
								role="img"
								aria-label={item.label}
								className="flex items-center gap-2 px-4 py-2 rounded-full border text-[0.78rem] font-medium transition-all duration-200 cursor-default"
								style={{
									background: "var(--clr-surface-2)",
									borderColor: "var(--clr-border)",
									color: "var(--clr-secondary)",
								}}
								onMouseEnter={(e) => {
									const el = e.currentTarget as HTMLElement;
									el.style.borderColor = "var(--neon-cyan)";
									el.style.color = "var(--neon-cyan)";
									el.style.boxShadow = "0 0 10px var(--glow-cyan)";
								}}
								onMouseLeave={(e) => {
									const el = e.currentTarget as HTMLElement;
									el.style.borderColor = "var(--clr-border)";
									el.style.color = "var(--clr-secondary)";
									el.style.boxShadow = "";
								}}
							>
								<span>{item.emoji}</span>
								<span>{item.label}</span>
							</div>
						))}
					</div>
				</div>
			</BlurFade>
		</Section>
	);
}
