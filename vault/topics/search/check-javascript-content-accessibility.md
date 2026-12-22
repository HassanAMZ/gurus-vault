---
topic: check-javascript-content-accessibility
gurus: [aleyda-solis, glenn-gabe, lily-ray]
built: 2026-11-11
---

# Check JavaScript content accessibility

Verify that important content is available to crawlers rather than depending entirely on browser rendering. · [Aleyda Solis](../../cards/aleyda-solis.md) · [Glenn Gabe](../../cards/glenn-gabe.md) · [Lily Ray](../../cards/lily-ray.md)

## In short

- Put important descriptions, reviews, FAQs, and main page content in HTML that crawlers can read without executing client-side JavaScript; a successful fetch alone does not prove accessibility. ([22:09](../../videos/aleyda-solis/NFYAwIYV1Ao.md) [▶](https://www.youtube.com/watch?v=NFYAwIYV1Ao&t=1329s)) ([7:13](../../videos/glenn-gabe/HtFyE5C_A8c.md) [▶](https://www.youtube.com/watch?v=HtFyE5C_A8c&t=433s))
- Audit both crawler permissions and readable content. Allowing an AI crawler is not enough if the response exposes little beyond the page shell. ([31:12](../../videos/lily-ray/DKAGf2lk488.md) [▶](https://www.youtube.com/watch?v=DKAGf2lk488&t=1872s))
- Disable JavaScript and reload key pages, then test AI retrieval by asking for the first and last paragraphs and comparing them with the actual page. ([2:37](../../videos/glenn-gabe/HtFyE5C_A8c.md) [▶](https://www.youtube.com/watch?v=HtFyE5C_A8c&t=157s)) ([12:20](../../videos/glenn-gabe/HtFyE5C_A8c.md) [▶](https://www.youtube.com/watch?v=HtFyE5C_A8c&t=740s))
- Test platforms and page types separately: success on a simple page does not establish that the same platform can retrieve a heavily interactive page. ([5:41](../../videos/glenn-gabe/HtFyE5C_A8c.md) [▶](https://www.youtube.com/watch?v=HtFyE5C_A8c&t=341s)) ([10:49](../../videos/glenn-gabe/HtFyE5C_A8c.md) [▶](https://www.youtube.com/watch?v=HtFyE5C_A8c&t=649s))
- Fix accessibility on the actual website rather than making separate Markdown files the main solution. ([4:08](../../videos/aleyda-solis/o2I3UXbGFNE.md) [▶](https://www.youtube.com/watch?v=o2I3UXbGFNE&t=248s))

## By guru

### Aleyda Solis

- **2026-11-06:** Make important descriptions, reviews, and FAQs accessible without relying on client-side JavaScript. ([22:09](../../videos/aleyda-solis/NFYAwIYV1Ao.md) [▶](https://www.youtube.com/watch?v=NFYAwIYV1Ao&t=1329s))
- Her rationale is AI discoverability: she cites tests in which many Western AI platforms did not render JavaScript and therefore could miss that content. ([22:09](../../videos/aleyda-solis/NFYAwIYV1Ao.md) [▶](https://www.youtube.com/watch?v=NFYAwIYV1Ao&t=1329s))
- **2026-08-15:** Prioritize making the actual website content accessible to AI crawlers, rather than treating separate Markdown files as the primary remedy; the website improvement benefits customers and discovery platforms together. ([4:08](../../videos/aleyda-solis/o2I3UXbGFNE.md) [▶](https://www.youtube.com/watch?v=o2I3UXbGFNE&t=248s))

### Glenn Gabe

- **2026-10-21:** Give an AI platform a page URL, request its first and last paragraphs, and compare the response with the actual content to check retrieval. ([2:37](../../videos/glenn-gabe/HtFyE5C_A8c.md) [▶](https://www.youtube.com/watch?v=HtFyE5C_A8c&t=157s))
- Do not equate a successful fetch with access to the main content: Claude retrieved a title and footer while reporting that its plain HTML fetch did not execute JavaScript. ([7:13](../../videos/glenn-gabe/HtFyE5C_A8c.md) [▶](https://www.youtube.com/watch?v=HtFyE5C_A8c&t=433s))
- Evaluate each AI platform independently. Gemini and Copilot returned correct paragraphs where three other platforms failed; Glenn attributes that advantage to Google's and Bing's search systems. ([5:41](../../videos/glenn-gabe/HtFyE5C_A8c.md) [▶](https://www.youtube.com/watch?v=HtFyE5C_A8c&t=341s))
- Include heavily interactive pages in the test set. Copilot handled earlier examples but failed on a parallax site, while Gemini retrieved that site's content. ([10:49](../../videos/glenn-gabe/HtFyE5C_A8c.md) [▶](https://www.youtube.com/watch?v=HtFyE5C_A8c&t=649s))
- Disable JavaScript and reload key pages to identify disappearing content and expose dependencies that may prevent AI retrieval. ([12:20](../../videos/glenn-gabe/HtFyE5C_A8c.md) [▶](https://www.youtube.com/watch?v=HtFyE5C_A8c&t=740s))

### Lily Ray

- **2026-05-13:** Audit whether AI crawlers have permission to access the site. ([31:12](../../videos/lily-ray/DKAGf2lk488.md) [▶](https://www.youtube.com/watch?v=DKAGf2lk488&t=1872s))
- Separately audit whether those crawlers can actually read the page content; permission alone is not sufficient. ([31:12](../../videos/lily-ray/DKAGf2lk488.md) [▶](https://www.youtube.com/watch?v=DKAGf2lk488&t=1872s))
- Treat rendering decisions as part of the audit: JavaScript-dependent pages can expose little or no content to crawlers even when access is allowed. ([31:12](../../videos/lily-ray/DKAGf2lk488.md) [▶](https://www.youtube.com/watch?v=DKAGf2lk488&t=1872s))

## Cases

- **Claude's partial retrieval:** A fetch returned the title and footer but missed client-rendered main content—evidence that “fetched successfully” is too weak a pass criterion. ([7:13](../../videos/glenn-gabe/HtFyE5C_A8c.md) [▶](https://www.youtube.com/watch?v=HtFyE5C_A8c&t=433s))
- **Different platforms, different results:** Gemini and Copilot returned the correct paragraphs on examples where three other platforms failed, supporting platform-by-platform verification. ([2:37](../../videos/glenn-gabe/HtFyE5C_A8c.md) [▶](https://www.youtube.com/watch?v=HtFyE5C_A8c&t=157s)) ([5:41](../../videos/glenn-gabe/HtFyE5C_A8c.md) [▶](https://www.youtube.com/watch?v=HtFyE5C_A8c&t=341s))
- **Parallax page as a harder test:** Copilot passed earlier examples but failed to retrieve the parallax site's content; Gemini succeeded, showing why simpler pages cannot stand in for interactive ones. ([10:49](../../videos/glenn-gabe/HtFyE5C_A8c.md) [▶](https://www.youtube.com/watch?v=HtFyE5C_A8c&t=649s))
