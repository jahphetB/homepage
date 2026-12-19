import { RESEARCH_SOURCE } from "../../data/research/researchData";
import "../../styles/research/ResearchMethodology.css";

const stages = [
	{ number: "01", title: "Generate", text: "Form every sequence of the selected length. Set aside any with missing or incorrectly nested brackets." },
	{ number: "02", title: "Execute", text: "Start with one zero cell and no input. Memory grows to the right. Moving left at the first cell leaves the pointer there. In the main experiment, adding one to 255 wraps the value back to zero." },
	{ number: "03", title: "Classify", text: "Record whether the program stops, repeats a state or reaches a limit. Reaching a limit alone leaves the result undecided." },
	{ number: "04", title: "Measure", text: "For programs that stop, count steps, bytes printed and cells visited. Compare their outputs and final memory states." },
];

export default function ResearchMethodology() {
	return (
		<section className="research-method" id="research-methodology" aria-labelledby="research-method-title">
			<div className="research-method__heading">
				<h2 className="research-method__title" id="research-method-title">How the experiment works</h2>
				<p className="research-method__lead">One version of the Busy Beaver problem asks how long a Turing machine with a given number of states can run on a blank tape and still stop. Here we measure size in Brainfuck commands. Each command executed costs one step, including a loop test.</p>
			</div>
			<ol className="research-method__flow" aria-label="Steps in the experiment">
				{stages.map((stage) => (
					<li className={`research-method__stage research-method__stage--${stage.number}`} key={stage.number}>
						<span className="research-method__stage-number">{stage.number}</span>
						<h3 className="research-method__stage-title">{stage.title}</h3>
						<p className="research-method__stage-text">{stage.text}</p>
					</li>
				))}
			</ol>
			<div className="research-method__notes">
				<p className="research-method__note"><strong className="research-method__note-label">Why a repeat proves a loop.</strong> If the next command position, current cell position, entire tape and input position all repeat, the same steps follow forever. The program cannot read back its output.</p>
				<p className="research-method__note"><strong className="research-method__note-label">What changes between runs.</strong> We compare limits of 512 and 4,096 steps. At the higher limit we also test 4-bit cells, which wrap after 15 instead of 255.</p>
			</div>
			<a className="research-method__source" href={`${RESEARCH_SOURCE}/blob/main/docs/SEMANTICS.md`} target="_blank" rel="noopener noreferrer">Read the execution rules ↗</a>
		</section>
	);
}
