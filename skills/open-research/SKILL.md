---
name: open-research
description: Find, read, reuse and cite Envisioning's open research. It covers emerging technologies with readiness levels and dated history, published forecasts checked against what happened, an AI and technology vocabulary, and a benchmark of what countries can do. Use when the user wants facts about an emerging technology, a list of technologies for an industry, how old forecasts turned out, a definition, country scores, or data to build on. Stage: sense.
---

# Open research

Everything here is free and needs no key. Read the page before you cite it.

## Where to look

| the user wants | go to |
| --- | --- |
| facts about one technology | `https://www.envisioning.com/technologies/<slug>.md` |
| technologies in one industry | `https://www.envisioning.com/research/<hub>.md`, or `find --hub <hub>` below |
| readiness now, its history, and forecasts, for all technologies | `https://www.envisioning.com/api/public/technologies` |
| how technologies relate | `https://www.envisioning.com/api/public/graph` |
| how published forecasts turned out | `https://www.envisioning.com/hindsight.md` |
| what a term means | `https://www.envisioning.com/vocab/<slug>.md`, all terms in `https://www.envisioning.com/llms-vocab.txt` |
| what a country can do | `https://ncb.envisioning.com/api/summary` |
| everything on the site | `https://www.envisioning.com/llms.txt` |

Add `.md` to any page address to get it as text.

**With MCP.** `https://www.envisioning.com/mcp` answers searches across all of
it, and `https://ncb.envisioning.com/mcp` answers for countries. This plugin
connects the first one. If its tools are in your list, use them before the
files.

**With a terminal.** The technology map skill has a lookup that merges
regional copies of the same technology:

```bash
node ../technology-map/scripts/library.mjs hubs
node ../technology-map/scripts/library.mjs find solar --min 7
```

## Read it with care

- A readiness level has a date. Give both.
- A level says how mature a technology is, never when it will arrive. For
  timing, look at how earlier forecasts about it turned out.
- A page about one country or company describes that case, not the technology.
- If a decision depends on a level, open the sources on the page and compare
  them with [`../../core/readiness.md`](../../core/readiness.md).
- If the library has nothing on a subject, say so and search elsewhere. Do
  not stretch a nearby entry to fit.

## Cite it

Text and data are CC BY 4.0: reuse and change them, with credit. One survey in
the forecast data is under ODbL. Images and animated explainers have no open
licence, so do not copy them.

```
Envisioning, "<page title>", as of <date on the page>. <address of the page>
```

For country scores, add the release number and the confidence, and credit the
original sources named on the page.
