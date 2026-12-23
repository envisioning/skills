---
name: information-design
description: Design charts, diagrams, maps, tables and data pages that a reader understands on their own. Covers choosing the form from the question, one meaning per colour, labels that stay readable at every width, honest numbers with sources, and a check before you ship. Use when making or reviewing any chart, diagram, dashboard, infographic, radar, timeline, slide with data or explanatory page, and when the user says a visual is confusing, busy, generic or ugly. Stage: make.
---

# Information design

A picture earns its place when the reader gets an answer from it faster than
from a sentence. These are the rules Envisioning uses for its own research.
Bring the user's fonts and brand colour. The rules work with any of them.

## 1. Start with the question

Before any drawing, write down three lines:

- **Reader:** who looks at it, and where (phone, meeting room, print).
- **Question:** the one question it answers, in their words.
- **Answer:** the sentence they should say after five seconds.

If you cannot write the answer, the data is not ready. If the answer is one
number, write the number and stop. When there are two questions, make two
pictures.

The title is the answer or the plain name of the thing. "Storage got cheaper
every year since 2010" beats "Storage cost analysis".

## 2. Choose the form

The question picks the form. The full list, with what goes wrong in each, is
in [`references/forms.md`](references/forms.md).

| the reader asks | use |
| --- | --- |
| which is bigger? | horizontal bars, sorted |
| how did it change? | a line, labelled at its end |
| is it on track? | a dot on a track with the target marked |
| how do two things relate? | a scatter with names on the points that matter |
| what belongs together, and how far away is it? | a radar map: sector, distance, size |
| what leads to what? | steps in reading order, joined by arrows |
| what is inside what? | nested boxes or layers |
| let me look one up | a table |

Many records with several facts each go in a table, not in cards. A pie, a
gauge or a 3D chart is never the best answer.

## 3. Give each visual property one meaning

- **Position** carries the most important fact. The eye reads it best.
- **Size** carries an amount. Scale the area of a circle, not the diameter.
- **Colour** has one fixed meaning on the whole page. Start with everything
  grey, then colour the one thing the reader must see.
- **Order** means something: size, time or sequence. The alphabet is for
  looking things up.

Write the meanings down before you draw. If two properties say the same thing,
remove one. If a colour is only there to look nice, remove it.

For categories, use position and a label. When only colour can separate them,
use at most four, and never red against green alone. For an amount, use one
hue from light to dark.

## 4. Put the words on the picture

- Label the thing itself. A legend makes the reader look twice.
- A label is always visible. Never hide one behind hover, and never drop one
  on a small screen. If the names do not fit, number the marks and list the
  names next to the picture.
- Text is at least 12px on screen, at every width. Do not put labels in an SVG
  that shrinks with the page: set the SVG to its real width, or keep the words
  in HTML.
- Say what an axis measures, with the unit. Name both ends of a scale:
  "1 a little, 5 a lot".
- Use the reader's words. "Ready to buy" beats "TRL 8" on its own.

## 5. Keep it quiet

- Lines are solid. For a weaker line use less weight or contrast. Dashes and
  dots add noise, and people read them as "planned" or "uncertain".
- Remove what carries no data: borders around borders, shadows, gradients,
  icons beside every word, small capitals above every heading.
- Align everything to a few edges. Uneven gaps look like meaning.
- A count is a number in a circle, in one style everywhere.
- Motion shows a change of state, such as a dot that moves when its value
  moves. Nothing moves for decoration. Respect reduced motion.

[`assets/kit.css`](assets/kit.css) has a base that follows these rules: type,
spacing, dark data panel, table, count, buttons, light and dark. Set
`--accent` and build on it.

## 6. Be honest

- Every number has a source and a date the reader can see. No sample data in
  something that looks real.
- Bars start at zero. A line may start elsewhere if the axis says so.
- Show a gap in the data as a gap. Do not join the line across it or write 0.
- Say which values are measured, which are judged and by whom.
- If the data does not support the answer from step 1, change the answer.

## 7. Make it work for everyone

- Text contrast is at least 4.5 to 1, and 3 to 1 for marks and large text.
  Check light and dark mode.
- Check it at 360px wide. Stack steps and columns. Keep a grid as a grid when
  its axes carry the meaning.
- Anything that can be pressed is a real button or link, at least 44px, and
  works from the keyboard with a visible focus.
- The text on the page states the same facts as the picture, so a screen
  reader, a search engine and a hurried reader get them too.

## 8. Check, then cut

```bash
node <skill>/scripts/check.mjs page.html
```

It finds the mechanical mistakes: small text, dashed lines, too many colours,
missing language or viewport, files loaded from elsewhere. Then look at the
result yourself, at phone width and at full width, and answer:

1. Can someone who has not seen the data say the answer in five seconds?
2. What can go without losing the answer? Remove it, then ask again.
3. Is each label next to its thing, and readable?
4. Does the same colour mean the same thing everywhere?
5. Can the reader find the source of each number?

When you review someone else's picture, answer the same five questions, name
the one change that would help most, and make it.

## Related skills

`technology-map` makes a finished radar with these rules built in. For an
animated drawing of how something works, use the
[explainer skill](https://github.com/envisioning/explainer-skill).
