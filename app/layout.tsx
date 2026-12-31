import QuickLinks from "@/components/QuickLinks";
import "@fontsource/jersey-10/latin-400.css";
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
	keywords: ["Krishang Bose", "portfolio", "software engineer", "full stack", "AI", "LLM", "Next.js"],
	authors: [{ name: "Krishang Bose", url: "https://github.com/krishang-bose" }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html
			lang="en"
			data-theme="dark"
			suppressHydrationWarning
			className={cn("font-sans", geist.variable)}
		>
			<body>
				<ClientShell>
					{children}
					<footer className="footer">
						<QuickLinks />
						<p>Krishang Bose &mdash; {new Date().getFullYear()}</p>
					</footer>
				</ClientShell>
			</body>
		</html>
	);
}
