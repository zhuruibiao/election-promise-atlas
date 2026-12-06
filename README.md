# Election Promise Atlas

An interactive evidence explorer for election pledges made by governing parties, governing blocs and elected mayors. Compare national, state or regional, and local government records in Australia and overseas. Selecting a bar or a table row opens its source, sample size, period and coding rule.

**Open [index.html](./index.html) in a browser after cloning or downloading the repository.** The explorer works offline. Source links require internet access. No build step, API key, package installation or server is required.

For a local web preview, run `python -m http.server 8000 --bind 127.0.0.1` from this folder and open <http://127.0.0.1:8000>. On a web server, the address updates with the filters and selected record so a view can be bookmarked or shared. The files can be served directly from the root of a GitHub Pages branch.

![Desktop preview of the explorer with Australian federal election terms and a selected record](./preview.png)

## Coverage in this edition

| Government level | Australia | International |
| --- | --- | --- |
| National | Four federal election terms in a common academic dataset, plus separate Gillard, Abbott–Turnbull and Albanese assessments | Twelve other democracies in the comparable study, plus individual assessments in India, Ghana and Chile |
| State or regional | Queensland, Victoria, Tasmania and the Australian Capital Territory | Québec under Pauline Marois and Philippe Couillard |
| Local | Ipswich mayor Teresa Harding’s 21-item campaign plan | Two end-of-term samples of Kosovo mayors across 26 and 27 municipalities |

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
| [regional.js](./regional.js) | International provincial and municipal records |
| [app.js](./app.js) | Filtering, chart, accessible table, source panels and export |

Each observation has a stable `id`, geographic `level`, `jurisdiction`, `country`, governing actor, assessment period, metric, percentage (`rate`), source sample size (`n`), and observed count (`k`) where reported. The `group` field identifies the unit of comparison. `kind`, `source`, `url` and `note` record provenance, selection and caveats. A null count preserves an author-reported rounded rate where the underlying count is unavailable. A published sample size can include indeterminate cases where the source says so.

To add an observation, check the original campaign, assessment date, denominator and outcome categories against the linked source. Record interim status and overlap in its note. Add a separate observation for a different measure only when the source distinguishes its components. Run `node --test` (Node 18+) from the project directory to check records and the benchmark arithmetic.
