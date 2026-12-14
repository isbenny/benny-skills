---
name: benny-numbers
description: Compare amounts, percentages, quantities and units across a source and rewritten Chinese draft. Use before publishing a data-driven post, report or video script to detect new or missing numbers with line references.
---

# 数字校对

Run the local comparison with Node 18+ from the skill directory. The first argument is the authoritative text and the second is the draft. Compare rendered text, not raw SVG or HTML.

```sh
node scripts/numbers.js source.md draft.md
```

Exit 2 means there are differences. Exit 0 means the extracted sets match. Other errors require checking the paths and runtime. In the JSON, added lines refer to the draft and omitted lines to the original. Inspect both contexts before recommending a change. A new number may be a valid calculation. Show the arithmetic, period and denominator when available.

The scanner handles common Arabic numerals and selected Chinese units. Verify Chinese number words, dates, ranges, sign, negation, and who each number describes separately. Identical number sets can still switch the amounts assigned to two stores. Return a short discrepancy list with line references. Do not silently change the underlying source.
