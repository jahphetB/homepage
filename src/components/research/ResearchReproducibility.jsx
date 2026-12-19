import { RESEARCH_COMMIT, RESEARCH_PAPER, RESEARCH_SOURCE } from "../../data/research/researchData";
import "../../styles/research/ResearchReproducibility.css";

const resources = [
	{ title: "Research paper", detail: "Methods, figures, findings and limitations in eight pages.", href: RESEARCH_PAPER, label: "Open PDF" },
	{ title: "Source code", detail: "Run the Python interpreter, generate programs and test the results.", href: RESEARCH_SOURCE, label: "Open repository" },
	{ title: "Study data", detail: "Browse summaries, individual program results and checksums for all four runs.", href: `${RESEARCH_SOURCE}/tree/main/data`, label: "Browse data" },
	{ title: "Program records (CSV)", detail: "All sequences of 4–6 commands with 8-bit cells and a 4,096-step limit.", href: `https://raw.githubusercontent.com/jahphetB/BrainF_busy_beaver-simulator/${RESEARCH_COMMIT}/data/runs/v1/steps4096-n4-6/programs.csv.gz`, label: "Download CSV.gz" },
	{ title: "Program records (JSONL)", detail: "The same 4–6 command results in JSON Lines, one record per line.", href: `https://raw.githubusercontent.com/jahphetB/BrainF_busy_beaver-simulator/${RESEARCH_COMMIT}/data/runs/v1/steps4096-n4-6/programs.jsonl.gz`, label: "Download JSONL.gz" },
	{ title: "Experiment configurations", detail: "Check the cell width and resource limits for each run.", href: `${RESEARCH_SOURCE}/tree/main/experiments/configs`, label: "View configurations" },
	{ title: "Reproduction instructions", detail: "Verify the datasets, repeat the experiments and rebuild the analysis.", href: `${RESEARCH_SOURCE}/blob/main/docs/PHASE_3_REPRODUCIBILITY.md`, label: "Read guide" },
	{ title: "Bibliography", detail: "Download the paper’s references in BibTeX format.", href: `${RESEARCH_SOURCE}/blob/main/paper/references.bib`, label: "View references" },
];

export default function ResearchReproducibility() {
	return (
		<section className="research-repro" id="research-reproducibility" aria-labelledby="research-repro-title">
			<div className="research-repro__heading"><h2 className="research-repro__title" id="research-repro-title">Reproduce the study</h2><p className="research-repro__lead">Start with the paper or explore the data behind the charts. To check the results locally, use Python 3.11 or later.</p></div>
			<div className="research-repro__resources">{resources.map((resource) => <article className="research-repro__resource" key={resource.title}><h3 className="research-repro__resource-title">{resource.title}</h3><p className="research-repro__resource-detail">{resource.detail}</p><a className="research-repro__resource-link" href={resource.href} target="_blank" rel="noopener noreferrer">{resource.label} ↗</a></article>)}</div>
			<div className="research-repro__steps"><h3 className="research-repro__steps-title">Run the tests and verify the first dataset</h3><pre className="research-repro__commands"><code className="research-repro__code">git clone https://github.com/jahphetB/BrainF_busy_beaver-simulator.git{"\n"}cd BrainF_busy_beaver-simulator{"\n"}python -B -m unittest discover -s tests -v{"\n"}python generate.py dataset verify data/runs/v1/primary-n1-5-s512</code></pre></div>
		</section>
	);
}
