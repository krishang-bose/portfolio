import { resume } from "@/data/resume";
import Section from "./Section";

export default function Contact() {
	const { email, github, linkedin } = resume.contact;
	return (
		<Section id="contact" title="Get in touch">
			<p>Open to internships, collaborations, and interesting projects.</p>
			<a className="email" href={"mailto:" + email}>
				{email} ↗
			</a>
			<div>
				<a href={github.url}>GitHub ↗</a>
				<a href={linkedin.url}>LinkedIn ↗</a>
			</div>
		</Section>
	);
}
