# Benny Skills

[Open the browser studio](https://isbenny.github.io/benny-skills/) · [中文](README.md)

Turn one Markdown draft into social cards, styled WeChat HTML, and timed SRT drafts. Compare two versions for missing or introduced numbers with source line references. The browser UI is in Chinese and works offline. No API key or account required.

Run `npx skills add isbenny/benny-skills` to choose from four self-contained Agent Skills. Each folder contains a standalone Node.js 18+ script. Run `node --test test.js` from the repository root to verify the examples.

Start with [the sample](examples/stock.md). The [edited copy](examples/rewrite.md) deliberately swaps 45 for 54. The number checker flags changes in value and unit sets. It cannot detect swapped labels or verify the underlying facts. Captions use estimated timing, not audio alignment. Review all drafts before publishing.

[MIT License](LICENSE)
