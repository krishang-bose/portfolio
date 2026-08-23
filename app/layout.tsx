import type { Metadata } from "next";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import ClientShell from "@/components/ClientShell";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
	title: "Krishang Bose — CS Engineer & AI Builder",
	description:
		"Portfolio of Krishang Bose — B.Tech CSE (Quantum Computing) at Bennett University. Full-stack developer, AI/LLM builder, competitive programmer.",
	keywords: [
		"Krishang Bose",
		"portfolio",
		"software engineer",
		"full stack",
		"AI",
		"LLM",
		"Next.js",
	],
	authors: [{ name: "Krishang Bose", url: "https://github.com/krishang-bose" }],
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html
			lang="en"
			data-theme="dark"
			suppressHydrationWarning
			className={cn("font-sans", geist.variable)}
		>
			<head>
				{/* Blocking script — runs before first paint, prevents white flash */}
				{/* biome-ignore lint/security/noDangerouslySetInnerHtml: trusted static init script */}
				<script
					dangerouslySetInnerHTML={{
						__html: `document.documentElement.setAttribute('data-theme','dark');`,
					}}
				/>
			</head>
			<body>
				<ClientShell>
					{children}
					<footer className="footer">
						<p>Krishang Bose &mdash; {new Date().getFullYear()}</p>
					</footer>
				</ClientShell>
			</body>
		</html>
	);
}

