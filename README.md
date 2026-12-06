# Election Promise Atlas

Project contributor · [zhuruibiao](https://github.com/zhuruibiao)

An interactive evidence explorer for election pledges made by governing parties, governing blocs and elected mayors. Compare national, state or regional, and local government records in Australia and overseas. Selecting a bar or a table row opens its source, sample size, period and coding rule.

**[Open the live Election Promise Atlas](https://zhuruibiao.github.io/election-promise-atlas-site/)** or go straight to [Australian states and territories](https://zhuruibiao.github.io/election-promise-atlas-site/?level=State%20%2F%20regional&metric=full#explorer), [Australian cities and councils](https://zhuruibiao.github.io/election-promise-atlas-site/?level=Local&metric=full#explorer), or [international comparisons](https://zhuruibiao.github.io/election-promise-atlas-site/?geo=International#explorer).

For offline use, clone or download this repository and open [index.html](./index.html) in a browser. Source links require internet access.

For a local web preview, run `python -m http.server 8000 --bind 127.0.0.1` from this folder and open <http://127.0.0.1:8000>. On a web server, the address updates with the filters and selected record so a view can be bookmarked or shared.

GitHub Pages serves the root of the `main` branch in the [public website repository](https://github.com/zhuruibiao/election-promise-atlas-site). To publish an update, run `node --test` here, then copy `index.html`, `style.css`, the JavaScript files referenced in the HTML, `US-RESEARCH.md`, and `.nojekyll` into that repository. Commit and push to its `main` branch to deploy.

![Australian city view of the explorer with Melbourne’s first-year assessment selected](./preview.png)

## Coverage in this edition

| Government level | Australia | International |
| --- | --- | --- |
| National | Four federal election terms in a common academic dataset, plus separate Gillard, Abbott–Turnbull and Albanese assessments | Twelve other democracies in the comparable study, plus individual assessments in the United States, India, Ghana and Chile |
| State or regional | All six states, the Australian Capital Territory and the Northern Territory | US gubernatorial campaigns and Québec under Pauline Marois and Philippe Couillard |
| Local | Brisbane, Gold Coast, Ipswich, Lake Macquarie, Logan, Melbourne, Sunshine Coast, City of Sydney and Wollongong | Two end-of-term samples of Kosovo mayors across 26 and 27 municipalities |

### United States

The [presidential view](https://zhuruibiao.github.io/election-promise-atlas-site/?geo=United%20States&metric=full#explorer) starts with PolitiFact’s “Promise Kept” verdict. Switch measures to see compromises and historical studies of party platforms. The [governors’ view](https://zhuruibiao.github.io/election-promise-atlas-site/?geo=United%20States&level=State%20%2F%20regional&metric=full#explorer) lets you select any of the 50 states. The December 2026 review found 41 chartable observations across 33 states. Each sample identifies its governor, assessment period, source and counting rule. The other 17 states have source-linked coverage notes. [US evidence review and state sources](./US-RESEARCH.md)

### Australian states and cities

Open the dashboard and choose **Australian states and territories** or **Australian cities and councils**. Use the place selector for a particular jurisdiction. The default measure in these views counts fully delivered commitments. Each result identifies its government, election, reporting period, evidence source and sample.

The state series span different terms and scopes. For example, the ABC’s first-year NSW review marked six of 18 selected promise groups delivered. South Australia’s Premier’s Delivery Unit reported approximately 90% delivery in June 2025 and did not publish exact counts in the report. These two results cannot establish which government delivered more of its platform. [NSW assessment](https://www.abc.net.au/news/2024-03-25/nsw-chris-minns-labor-government-one-year-anniversary/103623904) · [SA annual report](https://dpc.sa.gov.au/about-the-department/attached-offices/premiers-delivery-unit/annual-reports/premiers-delivery-unit-annual-report-2024-25/the-agencys-performance)

In Melbourne, a journalist assessed 24 promises from Nick Reece’s 2024 campaign after one year. Two were fully delivered and eight others partly delivered. Both chart measures use the same 24 commitments. Reece disputed some classifications. [First-year assessment](https://www.brisbanetimes.com.au/national/victoria/a-mayor-on-a-mission-nominates-crime-crackdown-as-biggest-achievement-of-his-first-year-20251120-p5nh2l.html)

Seven other municipal samples reproduce **Raw Aus Pol’s published verdicts** as retrieved on 6 December 2026. The publisher identifies itself as Labor-supporting political commentary. Each rate counts entries marked kept out of all the entries in that city's file. The tracker selects different pledges for each mayor. Brisbane’s selection was reconstructed retrospectively, and several Sydney commitments have later deadlines. A zero represents zero kept verdicts at that snapshot. Each city record links to the individual verdicts and their cited evidence. [Council trackers](https://rawauspol.com/councils/) · [Publisher disclosure](https://rawauspol.com/)

Ipswich’s 100% is an estimate for one mayor’s initial plan by February 2021. ABC reported that its promises had been delivered. The council’s publication identified 21 items and recorded some still underway at the original 100-day deadline. [ABC reporting](https://www.abc.net.au/news/2021-02-25/ipswich-mayor-teresa-harding-one-year-after-election/13187978) · [100-day report](https://www.ipswichfirst.com.au/major-commitments-all-achieved-and-on-track-after-councils-first-100-days-in-office/)

## Explore

- Choose a geography, government level and outcome measure. Search country, government, study or year. The measure menu offers the definitions available for the selected scope.
- Switch between chart and table. Each bar uses the same 0–100% scale. Related observations are grouped by country comparison, election term, study sample or pooled benchmark.
- Use the coverage matrix to find observations at a different level. The CSV download contains the current selection, including citations and methodological notes.

## Interpreting a rate

**Fully delivered** counts the source’s completed or kept category. **Fully or partly delivered** also credits partial implementation as defined by the source. **Legislative completion** refers to the final legislative stage. A bill can become law before the associated public service reaches people.

Results are curated observations, with dates and government attribution for each one. A term-end audit, an in-term report and a 100-day assessment answer different questions. Government reports are identified as self-assessments. Local records can describe a mayor or a group of mayors from multiple parties. Gaps indicate a lack of verified observations in this edition.

The lead comparison uses four Australian federal campaign samples (705 pledges) and a separate pool of 9,133 governing-party pledges in selected European and North American elections. Larger pledge samples have more weight in the pooled results. The 13-country pool includes both. Country summaries, terms and some alternative measures overlap, so summing denominators across the explorer double-counts pledges. [Australian study, figures 1 and 5](https://doi.org/10.1177/13540688251317603) · [12-country study](https://doi.org/10.1111/ajps.12313)

## Data and maintenance

| File | Contents |
| --- | --- |
| [national.js](./national.js) | National studies, term records and comparative benchmarks |
| [australia-regional.js](./australia-regional.js) | Australian state, territory and available municipal observations |
| [australia-city-trackers.js](./australia-city-trackers.js) | Seven city-level political commentary snapshots with links to the source verdicts |
| [regional.js](./regional.js) | International provincial and municipal records |
| [united-states.js](./united-states.js) | Presidential and gubernatorial evidence, plus coverage notes for all 50 US states |
| [app.js](./app.js) | Filtering, chart, accessible table, source panels and export |

Each observation has a stable `id`, geographic `level`, `jurisdiction`, `country`, governing actor, assessment period, metric, percentage (`rate`), source sample size (`n`), and observed count (`k`) where reported. The `group` field identifies the unit of comparison. `kind`, `source`, `url` and `note` record provenance, selection and caveats. Null counts preserve an author-reported rate when the source omits the count or sample size. The export leaves these cells blank. A published sample size can include indeterminate cases where the source says so.

To add an observation, check the original campaign, assessment date, denominator and outcome categories against the linked source. Record interim status and overlap in its note. Add a separate observation for a different measure only when the source distinguishes its components. Run `node --test` (Node 18+) from the project directory to check records and the benchmark arithmetic.
