"use client";

import { ThemeProvider } from "@/context/ThemeContext";
import NavBar from "./NavBar";
import ScrollProgress from "./ScrollProgress";
import Rocket from "./Rocket";

export default function ClientShell({ children }: { children: React.ReactNode }) {
	return (
		<ThemeProvider>
			<NavBar />
			<ScrollProgress />
			<Rocket />
			{children}
		</ThemeProvider>
	);
}
