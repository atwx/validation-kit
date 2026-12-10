# Changelog

## 0.8.0 – 2026-12-10

- Own pages with entries: a directory in `paths.pages` with `_index.md` (`id`, `title`, `schema`) and one Markdown file per entry becomes a collection in FriendlyBase (full-width table, filters, optional `_views.yml`) and a table in the HTML report. A property of type `requirements` holds requirement ids (a relation to the requirements in FriendlyBase). `vkit check` checks the entries against the schema and the requirement ids against the catalogue.

## 0.7.1 – 2026-12-10

- Own pages and the summary of "What has changed": a requirement id in a table row becomes a link with the separator `\|`, so it no longer splits the cell in FriendlyBase.
- HTML: the small Markdown of the report knows tables (own pages).

## 0.7.0 – 2026-12-07

- "What has changed": `behaviour.changes.summary` names a Markdown file (relative to the project) written by hand; it replaces the list of highlights under "The most important changes" in the FriendlyBase package and the HTML report. Requirement ids in it are linked.

## 0.6.0 – 2026-12-07

- Own pages: Markdown files in `paths.pages` (default `pages/`, frontmatter `id` and `title`) become pages of the FriendlyBase package (after "What has changed") and of the HTML report (in the navigation); requirement ids in them are linked. `vkit check` requires id and title.
- HTML: the small Markdown of the report also knows headings, bold, links, numbered lists and quotes (`> `).

## 0.5.2 – 2026-12-05

- "The most important changes" show the text of the change with a link to its requirement, without the requirement's title (which often names the old behaviour).

## 0.5.1 – 2026-12-05

- "What has changed" for one domain variant: `behaviour.changes.variant` lists (and requires the section for) only the requirements of that variant.

## 0.5.0 – 2026-12-05

- "What has changed": with `behaviour.changes.targets` the HTML report (`changes.html`) and the FriendlyBase package (page `changes`, first in the space) list the inventory entries with these targets by area, each with its section `## Change` (`behaviour.sections.change`) for the people using the system and a link to its requirement; entries with `highlight: true` also form a short list on top. The requirement page shows the section as "What changes".
- `vkit check` reports entries with one of these targets but without the section.

## 0.4.1 – 2026-11-13

- Levels: a level without requirements of a variant gets no row.

## 0.4.0 – 2026-11-13

- Requirement levels (`levels` in the config, `level:` per requirements file with an override per requirement, default the first level), e.g. business behaviour and operating structure. Without levels nothing changes.
- Progress per level and variant: `vkit status` ("Glasmacher: Fachlich 100 %, Bedienstruktur 14 %, gesamt 93 %"), HTML report and FriendlyBase overview ("By level").
- FriendlyBase package: requirement property `level` (`ebene`) and a board "By level".
- `vkit check` rejects unknown level ids.

## 0.3.2

- Plain Playwright tests of one spec file form one flow with a step per test, instead of a flow per test. A failed test is a deviation of its step, not an aborted flow.
- `flowTitles` in the config names these flows by spec file; otherwise the shared describe block or the file name is the title.

## 0.3.1 – 2026-11-13

- FriendlyBase package: ids longer than 90 characters (long test titles) are cut and get a short hash of the full id (FriendlyBase allows 100)

## 0.3.0 – 2026-11-13

- State of the new system: the `build` field of the behaviour inventory is counted per variant and area with the share done (`behaviour.progress`: done, partial, exclude, excludeTargets); HTML overview, `vkit status` and FriendlyBase package (requirement property, board "By state of the new system", counts block and tables on the summary page)
- Without a configured done value among the options (own value names) the counts are shown without a share

## 0.2.3 – 2026-11-08

- Screenshots of flow tests run on another machine or in a container (absolute paths such as `/e2e/test-results/…`) are found next to the Playwright report

## 0.2.2 – 2026-11-08

- Plain Playwright tests marked with `test.fail('…')` count as known defect of the system under test (step not fulfilled, flow not aborted); the description is the note
- Report: plain background for code inside code quotes

## 0.2.1 – 2026-11-08

- Code quotes are matched with whitespace normalisation only; `<`, `*`, `_` in code no longer break the check

## 0.2.0 – 2026-11-07

For rebuilds with a different model, where the legacy code is the source and
one model is to serve several variants.

- Code as source (`kind: code`): every file is a section, quotes are checked
  per file, the report shows the line and links to it (`url` template)
- Domain model (`domain/`): concepts with attributes, states, relations and
  legacy mapping per variant; requirements name `domain`, `variants`,
  `realisation`; `vkit check` and the report show the fit per variant
  (share realised by core and configuration)
- Skill: reference `domain.md`, the two situations “same model” and
  “different model”
- Not yet in the FriendlyBase package: domain model and fit

## 0.1.0 – 2026-11-07

First version, extracted from the validation of the Schölly IMS upgrade
(Silverstripe 4 → 6).

- Catalogue and source registry in YAML, quote check against the source text
- Behaviour inventory and questions as FriendlyBase collections, with field mapping
- Flow tests for Playwright (`createFlowTest`), plain Playwright tests with requirement ids
- Rule tests from a JSON file or JUnit XML (`vkit junit`)
- HTML report with traceability matrix and checksums, FriendlyBase package
- `vkit init` templates in English and German, skill `validation`
