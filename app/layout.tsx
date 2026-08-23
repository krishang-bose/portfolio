import type { Metadata } from "next";
import "./globals.css";
import { Geist } from "next/font/google";
import dynamic from "next/dynamic";
import { ThemeProvider } from "@/context/ThemeContext";
import { cn } from "@/lib/utils";

// These components use browser-only APIs (mouse events, window, Framer Motion
// animations) — SSR output would never match, so skip SSR entirely.
const SmoothCursor  = dynamic(() => import("@/components/SmoothCursor"),  { ssr: false });
const ScrollProgress = dynamic(() => import("@/components/ScrollProgress"), { ssr: false });
const StarField     = dynamic(() => import("@/components/StarField"),     { ssr: false });
const Dock          = dynamic(() => import("@/components/Dock"),          { ssr: false });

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
				{/* biome-ignore lint/security/noDangerouslySetInnerHtml: trusted static string, not user input */}
				<script
					// biome-ignore lint/security/noDangerouslySetInnerHtml: trusted static init script
					dangerouslySetInnerHTML={{
						__html: `document.documentElement.setAttribute('data-theme','dark');`,
					}}
				/>
			</head>
			<body>
				<ThemeProvider>
					<SmoothCursor />
					<ScrollProgress />
					<StarField />
					<Dock />
					{children}
					<footer className="footer">
						<p>Krishang Bose &mdash; {new Date().getFullYear()}</p>
					</footer>
				</ThemeProvider>
			</body>
		</html>
	);
}
