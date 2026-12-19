# Sources for the Brainfuck research page

The [dashboard and simulator](https://yaphet-bashahider.vercel.app/#/bfbbn-page)
use analysis version `v1` and test examples from the
[research repository at ac2d7aa](https://github.com/jahphetB/BrainF_busy_beaver-simulator/tree/ac2d7aac21fb49218764cc8022e03b504b947735).
`RESEARCH_COMMIT` in `researchData.js` pins the two compressed downloads to
that revision. The paper has a separate revision because its text can change
without changing any measurements.

| Local file | Upstream file |
| --- | --- |
| `summary.json` | `data/analysis/v1/summary.json` |
| `runtime-output.csv` | `data/analysis/v1/runtime-output.csv` |
| `witnesses.json` | `data/analysis/v1/witnesses.json` |
| `semantics.json` | `tests/fixtures/semantics.json` |

The first three files supply the charts and example programs. Files in the
table are relative to this directory. The [paper served by the site](../../../public/research/brainfuck-productivity.pdf)
matches [the revised manuscript’s PDF](https://github.com/jahphetB/BrainF_busy_beaver-simulator/blob/861c6bd2eaefa35588b69c359b308cab4298e86e/paper/brainfuck-productivity.pdf).

## Comparing the simulator with the study

The [browser interpreter](../../features/research/brainfuckMachine.js) uses
8-bit cells even when the dashboard shows 4-bit results. Selecting a program
loads its commands into the simulator with the current input and step limit.
The study uses empty input. Browser limits on tape and output can stop a run
earlier. A resource stop leaves termination undecided.

Run `npm test` from the portfolio root to check the interpreter against the
shared Python examples in `semantics.json`. Run `npm run build` to include the
data and paper in the static site. When updating the study data, check the
upstream fields and pin the corresponding dataset revision in `researchData.js`.
