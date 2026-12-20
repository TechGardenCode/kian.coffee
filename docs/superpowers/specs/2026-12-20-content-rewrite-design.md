# kian.coffee content rewrite — design

Date: 2026-12-20 · Size: small change (copy + content files, no new routes)

## Why

The site reads as an AI brag sheet: stat-heavy, thin on substance, and out of
date. Content was last touched 2026-05-04; the estate has moved a long way since
(LGTM retired for Overwatch, second AZ live, Keycloak, host auto-update…).

## Readers and goal

Two readers: a recruiter / hiring manager, and homelab peers. Show **skills and
judgment, not stats**. Kian is positioned as an architect-generalist; AI is one
tool among many, not the headline.

## Goals

- Every piece of work reads as problem → decision → trade-off (→ what I'd change).
- Every fact on the site is true today and checkable against the estate.
- Personality stays (coffee, cat, fantasy), as a line, not as metrics.

## Non-goals

- No route, nav, or design-system changes. No new components unless a stat-only
  one has to be dropped.
- No long-form lab write-ups (follow-up; the blog is their home).
- No career content written by Claude: the job section is an outline Kian fills.

## Anti-goals (a failure even if it ships)

- Any number used as a boast (revenue, engineer counts, "+50%", books read,
  "days since Plex down").
- Any claim not backed by something running: the local-LLM ops loop and the
  N8N/local-LLM home automation are cut.
- Placeholders visible on the live site (`[model · year]`, `TODO`).
- Operational topology on a public page: no IPs, hostnames, CIDRs, AZ codes.

## Approaches

- **A. Rewrite in place (chosen).** Same pages; rewrite copy and content files.
  Smallest change, ships fastest.
- B. A + merge /projects into /lab and /uses into /now. Rejected: breaks links
  and nav for an unproven reader gain.
- C. A + long-form lab stories. Deferred: the right home is the blog, later.

## Page by page

- **Home** — hero rewritten around how Kian works (end-to-end across frontend,
  backend, data, platform). Metric band removed. "Selected work" keeps three
  Mastercard stories but as problem/decision/trade-off with no numbers; stack
  chips stay. Workshop teaser shows only real projects. Lab teaser facts fixed.
- **/work** — `work.ts` gains an optional per-role outline: `scope`,
  `problems`, `decisions`, `skills`, `refs`. Page renders only filled fields; until
  filled it shows today's role/date list. Kian fills it (or hands references).
- **/projects** — drop the two unbacked AI projects. Keep and refresh the
  hybrid cloud, network, NAS/backups, kian.coffee, Hausparty, Pelican/Wings.
  Add this year's real work where it is a skill story: Overwatch (own
  monitoring/alerting plane), host auto-update with rollback, single sign-on
  across apps (Keycloak). Each gets a one-paragraph decision story.
- **/lab** — correct stats (clusters, sites, hosts), principles (second AZ
  live; observability is Overwatch; backups: nightly off-site pull), stack
  groups (LGTM out, Overwatch/ClickHouse/OTel in; Keycloak; Garage). Regenerate
  `lab.generated.ts` from current inventory if the generator still works; strip
  anything it emits that's topology. Diagrams: fix labels that name retired
  systems; no redraws.
- **/uses** — show real items only; drop every placeholder row (groups with
  nothing real are removed). Refresh the ops toolbelt (LGTM out).
- **/now** — new snapshot dated at ship; no Mastercard claims beyond what Kian
  provides (the Mastercard block becomes a stub hidden until filled, same rule
  as /work).
- **SEO descriptions** — match the new copy.

## Builder's calls (Kian can override)

- Facts come from the repo, memory, and `.ai/OPEN-ITEMS.md`; anything
  uncertain is left out rather than guessed.
- Voice: plain, first person, short sentences, the May "humanize" voice, minus
  the jokes that lean on stats.
- Ships through the normal app flow: push → CI → dev; prod via the promote PR
  Kian merges.
