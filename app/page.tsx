import About from "@/components/About";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Leadership from "@/components/Leadership";
import Projects from "@/components/Projects";
import Research from "@/components/Research";
import Skills from "@/components/Skills";

export default function Home() {
	return (
		<main>
			<Hero />
			<Education />
			<Projects />
			<Research />
			<Skills />
			<Experience />
			<Achievements />
			<Leadership />
			<About />
			<Contact />
		</main>
	);
}
