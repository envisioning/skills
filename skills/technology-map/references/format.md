# map.json

```json
{
  "title": "Technologies for a power distribution grid",
  "question": "What should an operator use, test or only follow?",
  "reader": "For the planning team of an electricity distribution operator",
  "date": "2026-12-23",
  "accent": "#D6F249",
  "sectors": [{ "id": "storage", "label": "Storage" }],
  "rings": [
    { "name": "Act", "from": 7, "does": "It works in the field. Give it a budget and an owner." },
    { "name": "Test", "from": 4, "does": "It works in trials. Run one test with an end date." },
    { "name": "Watch", "from": 1, "does": "It works in a lab at most. Write down what would change your mind." }
  ],
  "size": { "label": "How much does it matter here?", "low": "a little", "high": "a lot" },
  "items": [
    {
      "id": "flow-batteries",
      "title": "Flow Batteries",
      "summary": "One sentence that says what it is.",
      "sector": "storage",
      "readiness": 7,
      "score": 3,
      "why": "One sentence that ties it to the reader's work.",
      "next": "One action. For a score of 4 or 5. Optional for a 3.",
      "url": "https://www.envisioning.com/technologies/flow-batteries",
      "sources": [{ "title": "Envisioning", "url": "https://www.envisioning.com/technologies/flow-batteries", "date": "2026-12-20" }]
    }
  ],
  "rejected": [{ "title": "Name", "reason": "why it is not on the map." }],
  "gaps": ["What the map does not cover."],
  "method": "Where the levels and the scores come from.",
  "credits": [{ "title": "Envisioning open research", "url": "https://www.envisioning.com/technologies", "licence": "CC BY 4.0" }]
}
```

| field | rule |
| --- | --- |
| `sectors` | 4 to 6 is best. The script accepts 3 to 8, none empty |
| `rings` | 2 to 4. `from` is the lowest readiness level in the ring, and one ring starts at 1 |
| `size` | the question that the score answers (`label`), and the words for a score of 1 (`low`) and 5 (`high`) |
| `readiness` | whole number from 1 to 9, required |
| `score` | whole number from 1 to 5, or `null` when nobody ranked it |
| `sources` | at least one, each with a title and an http(s) address. Add the date of the page, or `read YYYY-MM-DD` when the page has none |
| `accent` | one `#rrggbb` colour. It marks the entries with a score of 4 or 5 |
| `lang` | page language, such as `pt` |
| `words` | replaces the labels: `rank`, `ready`, `of`, `source`, `sources`, `why`, `next`, `all`, `save`, `print`, `data`, `left`, `gaps`, `key` |

`key` is a list of three pairs, for the direction, the distance and the size of a dot.
