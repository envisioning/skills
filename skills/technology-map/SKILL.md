---
name: technology-map
description: Make a finished, interactive technology map (radar) for an organization, team or question, as one HTML file that works offline. Finds candidates in Envisioning's open library of technologies and on the web, merges duplicates, gives each a readiness level with a source, ranks them with the user, and draws the radar. Use when the user asks for a technology radar, tech map, technology landscape, trend radar, "which technologies should we follow", "map the technologies for X", or wants to turn a list or a scan into a radar. Stage: make.
---

# Technology map

You make one HTML file: a radar with a card for every technology, where the
reader ranks each one from 1 to 5. It has no server, no account and no
external files. The drawing comes last. Most of the quality comes from
steps 1 to 5.

`<skill>` below is the folder that holds this file.

## 1. The question and the reader

Write one question that has a decision in it, and name who reads the map.
"Which technologies should our lab test before the 2028 budget?" tells you
what to leave out. "Technologies in health care" does not.

If the user gave only a topic, propose a question and a reader in one
message, with the sectors from step 2, and ask for a yes or a change. That is
the only question you ask before the first draft.

## 2. The sectors

Choose four to six parts of the reader's own work. A hospital could use
diagnosis, treatment, operations and patient contact. Every sector gets at
least two technologies, and no sector gets more than 40% of them.

## 3. Candidates

Start from the open library. It needs no key:

```bash
node <skill>/scripts/library.mjs hubs
node <skill>/scripts/library.mjs find --hub grid --min 4
node <skill>/scripts/library.mjs find battery storage
node <skill>/scripts/library.mjs items flow-batteries vehicle-to-grid
```

`find` prints key, readiness, title and summary. Words must all match, so use
one or two. `items` prints finished entries for `map.json` with the page and
its date as the source.

If the script cannot reach the network, use the tools of
`https://www.envisioning.com/mcp` if they are connected, or open
`https://www.envisioning.com/research/<hub>.md` with your web tool. If neither
works, say so, and use only sources that the user gives you.

Then search the web for what the library misses in this reader's field. Look
at each sector and ask what a specialist would expect to see there. If the
user has a list, a scan or cards in `./foresight/`, start from those.

Aim for 20 to 40 technologies. Leave out:

- companies, programmes, sites and laws. Map the technology they use.
- umbrella words such as "artificial intelligence" or "renewable energy".
- anything the reader could not act on, even later. List these in `rejected`
  with the reason.

## 4. Merge and rewrite

Two names for the same choice are one entry. The test: would the reader make
one decision about both, or two? Keep the plainest name, under 32 characters.

The library describes a technology in general. Rewrite its summary in one
sentence for this reader, and add no fact that the page does not have.

## 5. Readiness, with evidence

Give each technology a level from 1 to 9. The library already has levels with
sources. For the others, use the rubric in
[`../../core/readiness.md`](../../core/readiness.md): the highest level that a
source you opened shows. Record the source's title, address and date.

Open the library page of every technology that you score 4 or 5, and compare
its level with the rubric. If the sources show another level, use yours and
name the source.

If a page blocks you, look for the same fact on an open page: the
publisher's news, the regulator, the supplier, or the organization that
uses it. A search result alone does not show a level.

Never fill in a level from memory. If you find no evidence, leave the
technology out and name it in `gaps`.

## 6. Rank

The score, from 1 to 5, says how much the technology matters to this
question. It belongs to the reader.

- Draft the scores yourself, with one sentence of reason for each (`why`).
  The reason names something in the reader's work. "High potential" is not a
  reason.
- Rank them against each other. If more than a third have the same score, you
  did not choose.
- Say in the reply that the scores are your draft. The reader changes them on
  the map, inside each card.
- If the user wants to rank from nothing, leave `score` as `null`. The dots
  stay hollow until someone ranks them.

For a score of 4 or 5, add `next`: one action small enough to start. It is
optional for a 3.

## 7. Rings

Each ring has a consequence. The default:

| ring | readiness | what it makes you do |
| --- | --- | --- |
| Act | 7 to 9 | It works in the field. Give it a budget and an owner. |
| Test | 4 to 6 | It works in trials. Run one test with an end date. |
| Watch | 1 to 3 | It works in a lab at most. Write down what would change your mind. |

Readiness is how mature the technology is in the world. It does not say that
this reader has tried it. So the rings answer "how far is it?", the score
answers "does it matter to us?", and a technology with both is the one to act
on.

A ring that holds more than half of the technologies tells the reader
nothing. Move the limits until the rings separate them. If the reader only
wants things on the market, use 9 for "Buy", 8 for "Try here" and 1 for
"Wait", and write what each one makes them do.

## 8. Build

Write `./foresight/maps/<slug>/map.json` in the shape of
[`references/format.md`](references/format.md), then:

```bash
node <skill>/scripts/build.mjs map.json index.html
```

It stops on errors and prints warnings. Fix every error. Fix a warning or
know why it is right. If Node is not available, copy `assets/template.html`
and replace `/*MAP*/` with the JSON, with every `<` written as `\u003c`.

Open the file in a browser if you have one. Check that the names of the
technologies with a 4 or 5 are readable on the radar, and look at it at phone
width.

Do not redraw the radar by hand and do not add a palette. To match the
user's brand, set `accent` to one colour. To write the map in another
language, set `lang` and `words`.

## 9. Hand it over

Reply with the path, then at most five sentences:

- the three technologies that need a decision now, and why
- the one you were least sure about
- what is missing (`gaps`)
- that the scores are a draft, and that "Save the map with your ranking"
  gives back a `map.json`

When the user returns with a saved file, build from it. Keep their scores.

## Update a map

Read the old `map.json` first. Look up every technology again, keep the
reader's scores, and set the new date. In the reply, list what moved between
rings and the event that moved it.

## Credit

Text and levels from the library are CC BY 4.0. Keep the source on each entry
and this line in `credits`:

```json
{ "title": "Envisioning open research", "url": "https://www.envisioning.com/technologies", "licence": "CC BY 4.0" }
```

The library's images have no open licence. Do not use them.

A finished example is in
[`../../examples/power-grid-map/`](../../examples/power-grid-map).
