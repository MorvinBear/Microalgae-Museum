# MoMa — design notes

Research-backed principles for the Museum of Microalgae site. Build new pages/sections
on these so the whole thing stays cohesive.

## The core idea
The site is a **dark gallery room**: one true-black canvas (`--ink: #000`) where the
microalgae photographs are the only colour and the only contrast. Everything else —
type, spacing, layout — stays quiet so the images glow.

## Principles applied

1. **Separate with whitespace, not lines or colour blocks.**
   Empirical studies find generous whitespace improves comprehension (~20%), is preferred
   by ~80% of readers, raises perceived trust, and lowers cognitive load. Hard 1px dividers
   and alternating section backgrounds make a page read as disconnected slabs. We removed
   all section borders and per-section backgrounds; sections sit on one canvas and are
   separated by space.
   - Coursaris & Kripintris (2012), *Web Aesthetics and Usability: An Empirical Study of the Effects of White Space*.
   - Chaparro et al. (Wichita State), *A Comparison of Four White Space Layouts*.

2. **One spacing scale = cohesion.** Every gap is drawn from a single token scale
   (`--space-*`) and sections share one rhythm (`--section-space`). Consistent spacing makes
   a page feel intentional; inconsistent gaps make it feel accidental and choppy. (4/8pt-style
   rhythm.)

3. **Gestalt proximity carries the structure.** Small gaps = "these belong together"
   (a section header sits close to its content); large gaps = "new topic." Spacing communicates
   grouping, so we don't need dividers to do it.

4. **Figure–ground: images are the figure, black is the ground.** On-black photos blend into
   the `#000` canvas with no seams, so each one reads as a glowing object, the way artworks
   read on a gallery wall. (Mirrors how MoMA / Rijksmuseum / Guggenheim foreground the work and
   keep chrome minimal.)

5. **Restraint.** Minimal nav, limited text, let imagery and one accent (`--algae` green)
   do the talking. Gentle hover motion (a small scale on gallery tiles) adds life without noise.

## Update: the light/navy/dark rhythm (refines "one flat canvas")

Eric's call after seeing flat-black drafts next to the original site: the page should
*breathe* the way the original did — black opening, a deep-navy "exhibit room" for the
gallery, a warm light room for the team, navy again for the closing, black footer.
A flat-black tunnel reads as monotone, not gallery-like. So:

- Full-bleed **room changes** (`--navy` gallery + closing, `--sand` team) are the structure
  of the page — deliberate, few, and full-width; not the per-section "alternating
  backgrounds" the rule below warns against. Everything *within* a room still separates
  by whitespace only.
- On `--sand`, use `--ink-on-sand` / `--dim-on-sand` text and `--algae-deep` for the accent
  (the bright `--algae` green fails contrast on light).

## Practical rules for this repo
- Don't add `border-top`/`border-bottom` between sections, and don't give sections their own
  background — except the designated "rooms" above. The base canvas is `--ink`.
- Vertical space between sections comes from `.section { padding-block: var(--section-space) }`
  (or the same token). Don't hand-pick one-off paddings.
- Cards/panels that genuinely need to lift off the canvas use `--ink-2` + a `--line` hairline —
  that's the *only* place a subtle block is allowed (e.g. the "What you'll find" cards).
- Keep prose to `--measure` (~65ch) max width.

## Behaviour & conversion principles (site v2)

The site is built to guide behaviour toward two co-equal goals — venues that **host** an event
and industry partners that **sponsor** one — plus researchers who **feature** their work. These
principles, drawn from public-engagement and conversion research, keep new pages on-strategy.
Apply them honestly: no dark patterns, and every claim must trace to the real evidence inventory.

1. **Trust before ask.** Sequence credibility (tagline → social proof → faces) *before* any CTA;
   never gate content. On the home page the order is hero → story → gallery → impact numbers →
   partner names → team faces → CTAs. An ask should never precede the trust it depends on.
2. **Awe as a behaviour lever, not decoration.** Lead with *scale* — the invisible world at
   planetary scale ("half the air you breathe"). The phacus-at-scale hero and the on-black organism
   portraits do this work; keep awe positive.
3. **Curiosity = information gap.** Pose a question, then visibly resolve it. The hero curiosity
   line sets up the About teaser; the Collection's "wonder fact" sets up the science below it.
4. **Social-proof hierarchy.** Recognisable names > photos > raw numbers. Lead partner lists with
   the highest-profile institutions (`FEATURED_PARTNERS` in `src/data/site.ts`), and link OUT to
   third-party validation — the published *Applied Phycology* paper (`PAPER_URL`) is the strongest.
5. **Form psychology.** Clear labels beat fewer fields. Short forms for low-motivation capture
   (one email field on the home page); longer qualifying forms are fine for high-motivation host
   and sponsor inquiries. Never lay fields out horizontally. Offer a named direct email as the
   zero-friction alternative.
6. **Execution is credibility.** Typos, broken links, and stale copy measurably damage trust —
   so the build is verified, every link resolves, and every image has real alt text.

Shared, single-source-of-truth data lives in `src/data/site.ts` (`IMPACT`, `FEATURED_PARTNERS`,
`PAPER_URL`) so numbers and partner names never drift between pages. All headline numbers trace to
the published paper.

## Sources
- [Best museum & gallery websites 2026 — Numiko](https://numiko.com/insights/best-museum-and-gallery-websites-2026)
- [Museum website design — HubSpot](https://blog.hubspot.com/website/museum-websites)
- [White space & cognitive load — Orrbitt](https://orrbitt.com/news/white-space-cognitive-load-designing-easier-processing/)
- [The importance of white space — Attention Insight](https://attentioninsight.com/importance-of-white-space/)
- [Web Aesthetics & Usability: Effects of White Space (Coursaris & Kripintris, 2012)](https://www.researchgate.net/publication/220202170_Web_Aesthetics_and_Usability_An_Empirical_Study_of_the_Effects_of_White_Space)
- [Law of Proximity — Interaction Design Foundation](https://ixdf.org/literature/topics/law-of-proximity)
- [Rhythm in web typography — Better Web Type](https://betterwebtype.com/rhythm-in-web-typography/)
