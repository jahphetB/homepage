import { getSummaryRows, RESEARCH_SOURCE } from "../../data/research/researchData";
import "../../styles/research/ResearchFindings.css";

export default function ResearchFindings() {
	const shortRun = getSummaryRows("primary-512").find((row) => row.length === 6);
	const longRun = getSummaryRows("primary-4096").find((row) => row.length === 6);
	const narrowRun = getSummaryRows("cell4-4096").find((row) => row.length === 6);
	return (
		<section className="research-findings" id="research-findings" aria-labelledby="research-findings-title">
			<div className="research-findings__heading"><h2 className="research-findings__title" id="research-findings-title">Key findings</h2><p className="research-findings__lead">Two six-command programs ran for almost the same number of steps. One printed 510 bytes. The other printed nothing.</p></div>
			<div className="research-findings__grid">
				<article className="research-findings__card"><h3 className="research-findings__card-title">A longer search reveals more output</h3><p className="research-findings__card-text">With 8-bit cells and a {shortRun.max_steps.toLocaleString()}-step limit, the largest observed values for six-command programs were {shortRun.T} steps and {shortRun.O} output bytes. At {longRun.max_steps.toLocaleString()} steps, those values rose to {longRun.T.toLocaleString()} steps and {longRun.O} bytes.</p></article>
				<article className="research-findings__card"><h3 className="research-findings__card-title">Where the steps go</h3><p className="research-findings__card-text"><code className="research-findings__code">+[&lt;&gt;+]</code> takes {longRun.T.toLocaleString()} steps to wrap a second cell back to zero without printing. <code className="research-findings__code">+[+..]</code> prints twice per loop, producing {longRun.O} bytes in 1,022 steps.</p></article>
				<article className="research-findings__card"><h3 className="research-findings__card-title">Smaller cells wrap sooner</h3><p className="research-findings__card-text">With 4-bit cells and the same 4,096-step limit, the six-command maxima fell to {narrowRun.T} steps and {narrowRun.O} bytes. Every program kept the same classification across the two cell widths.</p></article>
				<article className="research-findings__card"><h3 className="research-findings__card-title">What remains unknown</h3><p className="research-findings__card-text">At 4,096 steps, {longRun.U} six-command programs remain undecided. Four five-command programs also reached the limit. A separate proof shows they move to a new cell on every loop and never halt.</p></article>
			</div>
			<div className="research-findings__boundary"><h3 className="research-findings__boundary-title">Scope of the study</h3><p className="research-findings__boundary-text">The results apply to programs of up to six commands with empty input and the execution rules described here. Earlier studies use different commands and overflow rules, so their runtime records cannot be compared directly with these values.</p><a className="research-findings__boundary-link" href={`${RESEARCH_SOURCE}/blob/main/paper/LITERATURE_AUDIT.md`} target="_blank" rel="noopener noreferrer">Read the literature comparison ↗</a></div>
		</section>
	);
}
