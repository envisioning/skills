# Envisioning skills

Free skills that teach your AI agent the methods we use on client work. Ask
for a technology map and you get a finished one: an interactive radar in a
single HTML file, with a source for every technology.

[![A radar map with 25 numbered technologies in five sectors. The most important ones are lime.](examples/power-grid-map/preview.png)](https://www.envisioning.com/docs/assistants/skills)

## Install

```bash
claude plugin marketplace add envisioning/skills
claude plugin install envisioning@envisioning
```

Then ask, in your own words:

> Make a technology map for a regional hospital. We have to choose what to
> test before the 2028 budget.

In the Claude app, download
[`technology-map.zip`](https://github.com/envisioning/skills/releases/latest/download/technology-map.zip)
and upload it as a skill in the settings. The
[latest release](https://github.com/envisioning/skills/releases/latest) has a
zip for every skill. They work in any agent that reads `SKILL.md`. The map
scripts need Node.js 22 or newer and nothing else.

## Start here

| ask for | skill |
| --- | --- |
| a finished technology map (radar) | `technology-map` |
| a chart, diagram or data page that people understand | `information-design` |
| facts from our library: technologies, forecasts, terms, countries | `open-research` |
| how ready one technology is, with the evidence | `readiness` |
| a map of your own organization, and what a change touches in it | `organization-map` |

## The whole method

| stage | question | skills |
| --- | --- | --- |
| **scope** | what decision, what boundary? | `scope` |
| **sense** | what is changing? | `open-research` · `readiness` · `signal` · `ground` · the scans below |
| **structure** | what does it connect to? | `merge` · `frames` · `implications` · `organization-map` |
| **project** | where could it go? | `scenarios` |
| **stress** | what does my plan assume? | `grill-the-future` |
| **make** | what do I hand someone? | `technology-map` · `information-design` · `report` · `artifact-from-the-future` |

## More plugins from the same place

Once the marketplace is added, each of these is one more
`claude plugin install <name>@envisioning`.

| plugin | what the agent learns |
| --- | --- |
| [`envisioning-foresight`](https://github.com/envisioning/foresight-skill) | to write a brief from our research and check a forecast against old ones |
| [`envisioning-research-data`](https://github.com/envisioning/research-data-skill) | to build a dataset that others can check |
| [`envisioning-explainer`](https://github.com/envisioning/explainer-skill) | to draw an animated explainer of how something works |
| [`envisioning-coding-for-non-coders`](https://github.com/envisioning/coding-for-non-coders-skill) | to coach you through your first prototype |

## The scans

Each runs the same pipeline — generate → merge → ground → score — against a
playbook that fixes the boundary, categories, metrics and sourcing rules.
These are the playbooks we run for clients in [Signals AI](https://signals.envisioning.com).

| skill | boundary you give it | categories | scored on |
| --- | --- | --- | --- |
| `horizon-scan` | a topic or domain | STEEP | impact |
| `technology-scan` | a field, sector or region | hardware · software · applications · ethics & security | readiness · impact · investment |
| `innovation-radar` | an industry or function | business model · operating model · process · product · channel · CX | novelty · adoption momentum · fit |
| `competitive-scan` | a named competitor set | product · pricing · GTM · hiring · funding · messaging | threat · momentum · confidence |
| `adjacency-scan` | your home position | category · customer · geography · channel · capability | fit · defensibility · time to entry |
| `regulatory-scan` | a jurisdiction + topic | proposed · enacted · enforcement · self-reg · court · standards | compliance impact · time to effect · breadth |
| `risk-radar` | an exposure surface | operational · geopolitical · supply chain · cyber · climate · reputational | likelihood · severity · horizon |

They chain. `scope` writes the briefing; scans emit cards; `ground` makes
them traceable; `merge` and `frames` structure them; `scenarios`,
`implications` and `grill-the-future` use them as evidence; `report` and
`artifact-from-the-future` turn them into something you can hand over.

Every card carries a grounding state and per-source verdicts
([`core/grounding.md`](core/grounding.md)) — a signal is never asserted
without saying what was read and what it said.

## Examples

[`examples/power-grid-map/`](examples/power-grid-map) is a finished map: the
`map.json` and the page built from it.

[`examples/europes-space-economy/`](examples/europes-space-economy) is a real
end-to-end run — briefing, scan index, three grounded signal cards, four
tensions, and the readout — with the coverage gaps it actually had.

## Standalone vs. connected

Every skill works with no account, and the method works with no network. Outputs land in
`./foresight/` in your project, as markdown with frontmatter.

When an **Envisioning MCP** is connected (`search`, `open`, `docs_write` are
present), the same skills:

- **ground** — check what Envisioning already knows before generating
  (`search` for prior signals, methodology, taxonomy entries)
- **persist** — write the output into Docs at a predictable path with the
  right category, so it is findable, annotatable and shareable
- **classify** — map to the Envisioning technology taxonomy instead of the
  generic STEEP fallback

The contract is in [`core/envisioning.md`](core/envisioning.md). The same
markdown file is what gets written either way; the MCP only changes *where*.

## Layout

```
core/          shared references every skill reads — never invoked directly
  signal-schema.md   the one card format
  taxonomy.md        STEEP fallback + how to resolve the live taxonomy
  maturity.md        maturity in words, for signal cards
  readiness.md       readiness from 1 to 9, with the evidence for each level
  voice.md           house style
  envisioning.md     ground / persist protocol
  grounding.md       grounding states, source verdicts, override rules
  scan.md            the generate → merge → ground → score pipeline
  playbooks/<slug>.md  one per scan: boundary, categories, metrics, sourcing
skills/<name>/SKILL.md
```

Skills are flat on disk because that is what plugin loaders discover; the
stage lives in each skill's frontmatter and in this table.

## Licence

The code is under the MIT licence. The research that the skills read from
envisioning.com is under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/):
use it in your own work and credit Envisioning. A map you make is yours.
