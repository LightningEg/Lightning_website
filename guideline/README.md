# The website's brand and design guideline

This is the map of the website's design system. Open the HTML documents in a
browser; the document title carries the current version. Voice and themes carry
their own dated revisions.

| Surface / concern | English authority | Arabic companion |
| --- | --- | --- |
| A · Shared base, from the PC app | [app.html](app.html) | [app-ar.html](app-ar.html) |
| B · Main website | [website.html](website.html) | [website-ar.html](website-ar.html) |
| C · Shared base, from the phone app | [phone.html](phone.html) | [phone-ar.html](phone-ar.html) |
| D · For Geeks website | [coders.html](coders.html) | No separate Arabic Part D |
| Writing and tone | [Brand voice](brand-voice.md) | Arabic rules included |
| Theme parts and delivery | [Themes](themes.md) | Shared technical contract |

Parts B and D govern the site. English documents govern except Arabic
typography and wording in Part B Arabic (B04/B10). Follow Arabic-specific rules
when producing Arabic screens; do not invent a separate layout or style system.

## Assets and templates

- [Reference logos and banners](../assets/logos/README.md) preserve source assets;
  they do not replace runtime assets automatically.
- [Theme creator kit](https://github.com/LightningEg/Lightning/tree/main/theme-kit)
  contains the brief, AI prompt, manifest template, preview and acceptance roster.
- [Template catalogue](../templates/README.md) covers reports and feedback.

## Maintenance

This is the website's own guideline (owner, 2026-12-23). Change it here, in one pull request: nothing is copied to or
from the app repository, whose [guideline](https://github.com/LightningEg/Lightning/tree/main/guideline) governs the app
and need not match this one. Parts A and C stay here because Parts B and D build on their shared rules (logo, colours,
words); they no longer say how the app looks.

With the app checked out beside this repository, `python ../Lightning/tools/guideline.py --dir guideline` lists the
sections and `python ../Lightning/tools/guideline.py --dir guideline B05` prints one.
