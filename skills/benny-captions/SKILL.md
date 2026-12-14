---
name: benny-captions
description: Convert a written voiceover to an estimated SRT timeline for short videos. Use for 口播字幕、短视频分句、字幕时间轴 drafts when there is text but no aligned speech transcript.
---

# 口播字幕

Use a spoken draft. Remove non-spoken directions and URLs. Keep numerical units, sign and qualifiers. If the user supplies real timecodes, preserve them and skip the estimation script.

Run from this directory with Node 18+. Replace the file paths. The last parameter is characters per second, 2 to 8, default 4.

```sh
node scripts/captions.js narration.md 4 > draft.srt
```

Review line breaks around product names and counts. Very long unbroken words or figures can exceed the target length. Report cue count and estimated duration from the last timestamp. Label timing as estimated and flag pauses or transitions to adjust against the recording. Never describe this as audio transcription.
