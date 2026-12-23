---
name: readiness
description: Give a technology a readiness level from 1 to 9 (TRL) with the evidence for it, the date it got there and what the next level would need. Use when the user asks "how ready is X", "what TRL is", "is this real yet", "how mature is", or wants to check a vendor's or a report's maturity claim. Stage: sense.
---

# Readiness

One technology, one level, and the source that shows it. The rubric is in
[`../../core/readiness.md`](../../core/readiness.md). Read it first.

## Run

1. **Say what you are scoring.** Write one sentence that defines the
   technology and its use. "Drones" cannot have a level. "Drones that deliver
   parcels in cities" can.
2. **Look in the open library.** Search `https://www.envisioning.com/mcp`
   with `search_technologies`, or get
   `https://www.envisioning.com/api/public/technologies`. An entry has a level, a
   date and often the event for each earlier level. Treat it as a claim to
   check: some levels are one off.
3. **Search from the top down.** Look for evidence of level 9, then 8, then 7.
   Stop at the first level that a source shows. Open the source. A search
   result snippet is not evidence.
4. **Look for the opposite.** Search once for failures, withdrawals and
   cancelled pilots. A product that left the market does not hold level 8.
5. **Write the result.**

## Output

```
<Technology>: readiness <n> of 9, <name of the level>
As of <YYYY-MM-DD>

Shown by: <what happened, who did it, when> (<link>)
Not yet <n+1>: <the evidence that is missing>
What would change this: <one event to watch for>
Checked: <the number of sources opened>, <what you could not open>
```

If two industries or regions differ, give a line for each. If the evidence
fits two levels, give the lower one and say what would settle it. If you
find no source, say that you found none and give no level.

To check someone else's claim, run the same steps and end with "supported",
"one or more levels too high" or "no evidence found", with the source.

Example: `/readiness "sodium-ion batteries for grid storage"`
