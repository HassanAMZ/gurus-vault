# panel.json

`gurus.mjs room` and the website replay a meeting from this file. Text is plain, without Markdown. `t` is the second in the video.

```json
{
  "question": "One sentence",
  "facts": ["What a stranger needs to know", "…"],
  "options": [{ "id": "a", "label": "Raise the price to $79" }],
  "date": "2026-12-22",
  "seats": [{ "slug": "alex-hormozi", "name": "Alex Hormozi", "why": "Why this seat, in a few words" }],
  "opening": [
    {
      "seat": "alex-hormozi",
      "pick": "a",
      "sure": 8,
      "says": "Three to five sentences.",
      "evidence": [{ "video": "oUmxbNB6BH0", "t": 364, "point": "What that moment teaches" }],
      "flips_if": "What would change this seat's mind"
    }
  ],
  "replies": [{ "seat": "josh-braun", "to": "alex-hormozi", "move": "hold | bend | switch", "pick": "b", "says": "Two or three sentences." }],
  "scores": [{ "seat": "alex-hormozi", "scores": { "a": 8, "b": 4 } }],
  "verdict": {
    "pick": "a",
    "sure": 7,
    "why": "Two sentences.",
    "case_against": "The strongest losing argument",
    "first_steps": ["…"],
    "wrong_if": "The number or date that would prove this wrong"
  }
}
```

Order matters: the replay plays `opening` and `replies` top to bottom, so put them in the order that makes the argument easiest to follow.
