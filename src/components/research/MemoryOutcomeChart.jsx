import "../../styles/research/MemoryOutcomeChart.css";

export default function MemoryOutcomeChart({ rows, sourceUrl }) {
	const maxMemory = Math.max(1, ...rows.map((row) => row.M));
	const maxOutcomes = Math.max(1, ...rows.map((row) => row.D));
	return (
		<article className="memory-chart">
			<h3 className="memory-chart__title">Memory use and distinct outcomes</h3>
			<p className="memory-chart__description">For each length, the memory bar shows the most cells visited by any program that halted. The count includes the starting cell. Outcomes match when the output bytes, final pointer position and all allocated cells agree, including trailing zeros.</p>
			<div className="memory-chart__legend"><span className="memory-chart__legend-item memory-chart__legend-item--cells">Most cells visited</span><span className="memory-chart__legend-item memory-chart__legend-item--outcomes">Distinct halted outcomes</span></div>
			<div className="memory-chart__rows">{rows.map((row) => (
				<div className="memory-chart__row" key={`${row.run}-${row.length}`}>
					<span className="memory-chart__length">n={row.length}</span>
					<div className="memory-chart__measures">
						<div className="memory-chart__track" title={`${row.M} cells visited by the halting program that used the most memory`}><span className="memory-chart__bar memory-chart__bar--cells" style={{ width: `${100 * row.M / maxMemory}%` }} /></div>
						<div className="memory-chart__track" title={`${row.D} distinct halted outcomes`}><span className="memory-chart__bar memory-chart__bar--outcomes" style={{ width: `${100 * row.D / maxOutcomes}%` }} /></div>
					</div>
					<span className="memory-chart__values">{row.M} cells · {row.D.toLocaleString()} outcomes</span>
				</div>
			))}</div>
			<p className="memory-chart__qualification">Each measure has its own scale. Both counts could increase if more programs halt. The average number of halting programs per outcome is {(rows[0].halted / rows[0].D).toFixed(2)} at length {rows[0].length}{rows.length > 1 && ` and ${(rows.at(-1).halted / rows.at(-1).D).toFixed(2)} at length ${rows.at(-1).length}`}. Individual outcomes vary in frequency.</p>
			<a className="memory-chart__source" href={sourceUrl} target="_blank" rel="noopener noreferrer">View summary data ↗</a>
		</article>
	);
}
