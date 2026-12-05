# Behaviour inventory and questions

Two collections in FriendlyBase package format under `behaviour/` (path:
`paths.behaviour`): a directory with `_index.md` (frontmatter `schema`) and one
Markdown file per entry. They can be edited in any editor or Obsidian and
imported into FriendlyBase.

## behaviour/inventory/<id>.md

```markdown
---
id: inv-fg-013
title: FG-013 Rejected requests stay on record
ref: FG-013          # requirement id (fields.ref)
target: question     # fields.target, values from the schema
build: as_target     # fields.build: state of the new system (optional)
questions: [q-008]   # fields.questions: linked questions
---

## Assessment

Why this target. For `keep`: what the legacy system does. For `fix`: what is
obviously wrong. For `question`: what the criterion asks and why it is not decided.

## Implementation

Optional: how the new system implements the target, with rule tests that prove it.
```

## behaviour/questions/<id>.md

```markdown
---
id: q-008
title: Keep rejected approval requests?
ref: Q-008
state: proposal      # open | asked | answered | proposal (fields.state)
---

## Question
## Background
## Until clarified      (what the new system does meanwhile: usually the legacy behaviour)
## Internal decision    (optional)
## Answer               (the client's answer, with date)
```

`vkit check` validates required fields and select values against the schemas,
that every requirement has exactly one inventory entry, that references between
inventory, questions and catalogue exist, and that a `question` target links a question.

## State of the new system (progress)

With a select field `build` in the inventory schema the reports show how far the
new system is: counts per value for every variant (or all requirements) and per
area, and the share done. The FriendlyBase package adds the field to every
requirement, a board "By state of the new system" and a counts block on the
summary page. Which values count is configured:

```js
behaviour: {
  // done: share; partial: shown, not in the share; exclude: left out by build
  // value (e.g. solved outside the system); excludeTargets: left out by target
  progress: { done: ['as_target'], partial: ['partial'], exclude: ['external'], excludeTargets: ['drop'] },
},
```

If none of the `done` values is an option of the schema (own value names such as
`wie_ziel`), the reports show the counts without a share until `done` is set.

## What has changed

For the people who use the system, the report can list everything that works
differently from the legacy system on a page of its own ("What has changed",
FriendlyBase page `changes`), by area, each point linked to its requirement.
Name the targets to list; every entry with one of them then needs a section
`## Change` (`behaviour.sections.change`), which `vkit check` enforces:

```js
behaviour: {
  sections: { change: 'Was sich ändert' },
  changes: { targets: ['adapt', 'fix', 'add', 'change', 'drop'] },
},
```

Write the section for its readers, not for developers: two or three sentences
on what was before, what is now and why, in the words of the user interface;
no class names, commits or requirement ids. `highlight: true` in an entry's
frontmatter puts it in the short list on top ("The most important changes").
The requirement page shows the section above the assessment. In a project
with several domain variants, `changes.variant: 'glasmacher'` lists only the
requirements of that variant (the readers of one variant do not need the
changes for another).

## Different field or section names

A German project can name fields and sections differently; map them in
`vkit.config.mjs`:

```js
behaviour: {
  inventory: 'inventar', questions: 'rueckfragen',
  fields: { ref: 'ref', target: 'ziel', build: 'neubau', questions: 'rueckfragen', state: 'stand', requirements: 'anforderungen' },
  sections: { assessment: 'Einordnung', implementation: 'Neubau', question: 'Frage', background: 'Hintergrund',
              interim: 'Bis zur Klärung', decision: 'Interne Entscheidung', answer: 'Antwort' },
  keepTarget: 'wie_altsystem', questionTarget: 'rueckfrage', proposalState: 'vorschlag', answeredState: 'beantwortet',
},
```

Rule tests can prove the target behaviour instead of the criterion (for `keep`
and `question` targets where the legacy behaviour misses the criterion): list
the requirement under `targets` instead of `reqs` in the rule-test file. They
are shown on the requirement page but do not count as proof of the criterion.
