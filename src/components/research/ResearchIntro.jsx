import { getSummaryRows, RESEARCH_SOURCE } from "../../data/research/researchData";
import "../../styles/research/ResearchIntro.css";

export default function ResearchIntro() {
	const lengthSix = getSummaryRows("primary-4096").find((row) => row.length === 6);
	return (
		<section className="research-intro" aria-labelledby="research-title">
			<div className="research-intro__content">
				<h1 className="research-intro__title" id="research-title">Computational Limits of Short Programs</h1>
				<p className="research-intro__subtitle">How long can six commands run, and how much can they print?</p>
				<p className="research-intro__goal">Brainfuck is a programming language with eight commands. They move between memory cells, change values, read and write bytes, and repeat instructions in loops. This study examines every sequence of one to six commands.</p>
				<div className="research-intro__actions">
					<button className="research-intro__action research-intro__action--primary" type="button" onClick={() => document.getElementById("research-dashboard")?.scrollIntoView({ behavior: "smooth" })}>Explore the data</button>
					<a className="research-intro__action" href={RESEARCH_SOURCE} target="_blank" rel="noopener noreferrer">Source on GitHub</a>
				</div>
			</div>
			<div className="research-intro__evidence" aria-label="Selected measured results">
				<div className="research-intro__stat"><strong className="research-intro__stat-number">1–6</strong><span className="research-intro__stat-label">commands per program</span></div>
				<div className="research-intro__stat"><strong className="research-intro__stat-number">{lengthSix.T.toLocaleString()}</strong><span className="research-intro__stat-label">steps in the longest observed six-command run that halted</span></div>
				<div className="research-intro__stat"><strong className="research-intro__stat-number">{lengthSix.O.toLocaleString()}</strong><span className="research-intro__stat-label">bytes in the largest output from a six-command program that halted</span></div>
				<p className="research-intro__qualification">With 8-bit cells, {lengthSix.U} six-command programs reached the 4,096-step limit. If any eventually halt, the observed maxima could rise.</p>
			</div>
		</section>
	);
}
