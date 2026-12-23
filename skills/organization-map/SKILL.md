---
name: organization-map
description: Map an organization (its goals, people, services, systems, customers and market) as plain files in Git, and connect outside changes to the part they touch. Uses Envisioning's open-source ontology engine with its three views and local MCP server. Use when the user wants an organization map, an ontology of their company, "what does this trend mean for us", or to link signals and technologies to goals. Stage: structure.
---

# Organization map

A technology map shows what changes outside. An organization map shows what it
touches inside. The engine is
[`envisioning/ontology-oss`](https://github.com/envisioning/ontology-oss),
under the MIT licence. The map is plain JSON and YAML in a Git repository
that the user owns.

You need Git, Node.js 24 and pnpm 10. Ask before you install any of them.

## 1. Start the sample

```bash
git clone https://github.com/envisioning/ontology-oss.git && cd ontology-oss
pnpm install && pnpm build
pnpm demo
```

It opens at `http://127.0.0.1:4310`. Read
`examples/orgs/org-envisioning/` before you write anything: it is the
reference for the file shapes.

## 2. Draft the map

```bash
mkdir -p ~/ontology && cp -R examples/registry ~/ontology/
SIGNALS_HOME=~/ontology pnpm cli onboard https://www.your-organization.org --public-only
```

This reads the public website through the Claude command line tool. Tell the
user before you run it. `--public-only` keeps the first draft to published
facts. Everything arrives as a proposal, and a person accepts it.

## 3. Fill the six layers

| layer | question to ask |
| --- | --- |
| Goals | What must be true in two years? Which number shows it? |
| People | Who decides, and who does the work? |
| Services | What do you provide, and what does it depend on? |
| Systems | Which systems and data would stop the work if they failed? |
| Customers | Who pays, who uses it, and are they the same? |
| Market | Which technologies, rules and players could change this? |

Map the whole organization, including the parts that nobody asked about.
Changes often arrive there. Start with 30 to 60 items. An item without a link
is a question to ask, so ask it or remove the item.

Write a fact only when a page or a person gave it to you, and record which.
Leave a number out if you do not have it.

## 4. Connect what changes

Take the short list from a technology map, or cards from a scan. For each
one, write an implication: what changed, which item it touches, and what
could happen to that item. An implication that touches "the organization" is
too vague. Name the service, the system or the goal.

## 5. Check

```bash
SIGNALS_HOME=~/ontology pnpm cli validate <slug>
SIGNALS_HOME=~/ontology pnpm cli detect-gaps <slug>
SIGNALS_HOME=~/ontology pnpm web
```

Fix what `validate` reports. Give the user the list from `detect-gaps` as
questions.

## Privacy

Keep the map in a private repository. Do not send its contents to a website
or another model without the user's yes. Never put it in this plugin's folder.

More: [quick start](https://www.envisioning.com/docs/ontology/quick-start),
[the six layers](https://www.envisioning.com/docs/ontology/six-layers).
