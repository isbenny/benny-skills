---
name: benny-cards
description: Turn Chinese or English Markdown notes into a paginated social carousel of 1080 × 1440 SVG cards. Use for 小红书图文、知识卡片、产品长图拆页 or a WeChat carousel with a pixel landscape, ink or sunset theme.
---

# 图文卡片

Keep the user's language. Turn each argument into a short heading and supporting sentences. For a business claim, keep the unit, period, denominator and exception with its number. Use a single # heading for the cover and ## headings for following cards. Do not invent quotes, measurements or an author name.

Run the bundled command with Node 18+ from this skill folder. Use absolute paths for the input file and a fresh output folder.

```sh
node scripts/cards.js draft.md new-cards pixel "栏目名"
```

Replace pixel with ink or sun if requested. Omit the final argument to show FIELD NOTES. Review all pages using the actual output. If a number has separated from its qualification, shorten that section or change the heading and re-render into another directory. Report the actual number of files. These are SVGs. For PNG, use the browser exporter at https://isbenny.github.io/benny-skills/ or a local renderer with a suitable font. Do not upload the source to a conversion site.
