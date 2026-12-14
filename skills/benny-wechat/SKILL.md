---
name: benny-wechat
description: Prepare a WeChat Official Account article from a draft or Markdown, with copyable inline HTML. Use for 公众号排版、微信图文草稿 or a locally previewable article. Does not publish or log in.
---

# 公众号排版

Keep confirmed quotes and sources distinct from the author's interpretation. If reorganizing a technical note, start with the user problem, show the result and reproducible inputs, then state the constraint that would change the conclusion.

Use only the supported Markdown subset. One # title, ## sections, separate paragraphs on separate lines, hyphen bullets, > quotes and **bold** phrases. Convert tables to labeled sentences if needed. Keep URLs as plain text. Raw HTML is escaped.

Run from the skill folder with Node 18+. Replace the paths with the source and a new output path. The final argument can be ink, sun or pixel.

```sh
node scripts/wechat.js draft.md ink > article.html
```

Preview the generated file. Check for lost units, list items, source links and quotations. Return the HTML draft and note that the platform editor may adjust styles after paste. Stop at the draft.
