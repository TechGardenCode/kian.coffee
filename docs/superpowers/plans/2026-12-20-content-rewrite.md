# kian.coffee content rewrite — implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rewrite the site's copy so it shows skills and judgment, is true today, and leaks no topology.

**Architecture:** Copy-only change inside existing pages and `src/app/content/*.ts`. One guard script (`scripts/check-content.mjs`) fails the build on banned patterns so the anti-goals stay enforced.

**Tech Stack:** Angular 21 (standalone, SSR), Tailwind v4, `@kian.coffee/beans` page templates.

**Spec:** `docs/superpowers/specs/2026-12-20-content-rewrite-design.md`

## Global Constraints

- No boast numbers: no `$`, `%`, `+` counts, "books read", "days since", engineer counts.
- No unbacked claims: no local-LLM ops loop, no N8N.
- No visible placeholders: no `[` … `]` text, no `TODO` in rendered copy.
- No topology: no IPs, hostnames (`ed-n`, `hx90`, `bd-n`, `rpi-n`, `dns-n`, `-nas`, `talos-*`), VLAN numbers, AZ codes (`1276`, `1501`).
- No routes, nav or new components. Voice: plain first person, short sentences (run the `humanizer` skill on every block of new prose).
- Facts allowed (checked 2026-12-20): 4 Talos clusters across 2 sites; second site live with its own prod cluster serving this site and failover tested; observability = Overwatch (own app: OpenTelemetry → ClickHouse → Spring Boot + Angular UI, alerts to Discord), LGTM retired; nightly off-site backups pulled by the second site's NAS; hosts update themselves on merge and roll back on failure; Keycloak (official operator, realms reconciled from git) gives one sign-in across apps; image tags moved by a single reconciler bot, prod via PRs a human merges; Cilium pod isolation is *planned*, not live.

## Review Focus

1. A role in `work.ts` with no outline fields → page shows company/title/dates only, no empty headings.
2. A role with some outline fields → only those subsections render.
3. Dark mode / mobile on the rewritten home hero → no overflow (long lines were the May bug).
4. Lab host groups with zero hosts after regeneration → group not rendered.
5. Copy pasted from the CV reintroducing a number → caught by the guard (test 1 below).

---

### Task 1: Content guard

**Files:** Create `scripts/check-content.mjs`; Modify `package.json` (`"check:content"`, prepend to `"build"`).

- [ ] Step 1: Write the guard: scan `src/app/content/*.ts`, `src/app/pages/**/*.{ts,html}` (excluding `pages/beans/**`), report `file:line` for each regex and exit 1 on any hit:
  `/\$\d/`, `/\d+%/`, `/\b\d+\+\s/`, `/\[[a-z][^\]]*·[^\]]*\]/` (placeholder style), `/\bTODO\b/`, `/\b(?:ed|bd|rpi|dns)-n\d\b|\bhx90\b|\b(?:cm|jb)-nas\b|talos-(?:core|dev|prod)/`, `/\b10\.\d+\.\d+\.\d+\b/`, `/\b(?:1276|1501)\b/`, `/\bLGTM\b|\bLoki\b|\bMimir\b|\bAlloy\b/`, `/\bN8N\b/i`, `/days since/i`.
  Lines in code comments (`//`, `*`) are skipped.
- [ ] Step 2: Run `node scripts/check-content.mjs`. Expected: FAIL listing current hits (proves it bites).
- [ ] Step 3: Commit `chore(content): add content guard` (guard not yet wired into `build`; wired in Task 6).

### Task 2: Lab page

**Files:** `src/app/content/lab.ts`, `scripts/build-lab-content.mjs`, `src/app/content/lab.generated.ts` (regenerated), `src/app/pages/lab/lab.component.ts`, `src/app/pages/lab/diagrams/{hardware-topology,ha-redundancy,platform-stack,network-topology,gitops-flow}.diagram.ts`.

- [ ] `build-lab-content.mjs`: drop `lgtm` label/description; descriptions name no hosts (e.g. dns → "Three DNS servers behind one shared address, zones replicated."); nas → "Primary copy of files plus backups; the second site pulls a nightly copy."; skip groups with zero hosts. Run `npm run build:lab`.
- [ ] `lab.component.ts`: inventory list renders `{{ group.label }} ×{{ group.hosts.length }}` + description, not hostnames. Fix the intro ("watched by Overwatch, an app I built for it"), the second-AZ paragraph (live), SEO description.
- [ ] `lab.ts`: `LAB_STATS` → counts only as plain facts, not boasts: clusters 4, sites 2; drop node/VLAN counts tied to topology. `LAB_PRINCIPLES` rewritten as decisions with trade-offs: one-repo GitOps with human-merged prod; second site as a standby that takes over; build-vs-buy for monitoring (why Overwatch replaced Grafana); hosts update themselves with rollback; data lives in apps that copy themselves, not on shared disks. `LAB_STACK`: observability group → OpenTelemetry, ClickHouse, Overwatch; platform adds Keycloak; drop Argo Workflows unless found in `homelab/`.
- [ ] Diagrams: replace hostname labels with role labels ("prod node 1/2/3", "hypervisor 1/2/3", "DNS · Pi", "edge · Pi", "NAS · site A", "NAS · site B"); `ha-redundancy`: LGTM box → "Overwatch (ClickHouse)" single instance, roadmap "secondary AZ" → done/removed; `platform-stack`: LGTM → Overwatch; `network-topology`: "observability" stays generic.
- [ ] Run `node scripts/check-content.mjs` — no hits under `pages/lab` or `content/lab*`. Commit `feat(lab): bring the lab page up to date and drop host names`.

### Task 3: Projects page

**Files:** `src/app/content/projects.ts`, `src/app/pages/projects/projects.component.ts` (SEO/intro only).

- [ ] Groups: "Infrastructure" (hybrid cloud across two sites; network segmentation; backups that leave the building), "Built for the lab" (Overwatch; hosts that update and roll back; one sign-in across apps), "Apps that ship from it" (kian.coffee, Hausparty, Pelican + Wings). Remove the "AI as a tool" group.
- [ ] Each `summary`: problem → what I decided → what it cost, 2–4 sentences, no numbers.
- [ ] Guard clean for these files. Commit `feat(projects): rewrite projects as decisions, drop unbacked AI projects`.

### Task 4: Home page

**Files:** `src/app/pages/home/home.component.html`, `home.component.ts`.

- [ ] Hero: name + "I build systems end to end: frontend, backend, data and the platform under them." One short personal line (coffee, cat, fantasy). Keep the three link-arrows. "Currently working on" list → drop Mastercard figures; 4 items, true today.
- [ ] Delete the `kc-page-band variant="metric"` block and remove `MetricComponent`, `KcPageBand` from imports.
- [ ] Selected work: same three stories, `[metrics]` removed, summaries rewritten as problem/decision/trade-off with no figures; kicker "Mastercard".
- [ ] Workshop teaser: four real cards mirroring Task 3 (two-site cloud, Overwatch, self-updating hosts, segmentation). Lab teaser: "Four Kubernetes clusters across two sites…, watched by Overwatch"; chips swap Grafana → OpenTelemetry, add Keycloak.
- [ ] SEO description: "Kian Alikhani. Systems architect. Work, homelab, and side projects."
- [ ] Guard clean. Commit `feat(home): lead with how I work, drop the stats`.

### Task 5: Work outline, /uses, /now

**Files:** `src/app/content/work.ts`, `src/app/pages/work/work.component.ts`, `src/app/content/uses.ts`, `src/app/content/now.ts`, `src/app/pages/now/now.component.ts` (only if it needs to skip hidden blocks).

- [ ] `WorkRole` gains optional `scope?: string; problems?: readonly string[]; decisions?: readonly string[]; skills?: readonly string[]; refs?: readonly { label: string; href: string }[]`. Each existing role gets a commented outline block (fields as comments with guiding prompts) for Kian to fill; nothing uncommented. Template renders each field under `@if` only when present (Review Focus 1–2).
- [ ] `uses.ts`: delete every item whose `detail` starts with `[`; delete groups left empty (Daily-driver, Coffee); fix homelab-hardware rows to no hostnames; toolbelt LGTM row → Overwatch. Update the file's doc comment.
- [ ] `now.ts`: `NOW_UPDATED_ISO = '2026-12-20'`; `NowFocus` gains optional `hidden?: boolean`; "At work" block `hidden: true` with a comment for Kian; "Self-hosted" block rewritten from this month's real work; "Learning" without book counts; page filters `hidden`.
- [ ] Guard clean. Commit `feat(work,uses,now): outline for roles, real items only, fresh snapshot`.

### Task 6: Wire guard, verify, ship

- [ ] `package.json`: `"build": "npm run check:content && ng build"`. Run `npm run build` — expected: guard passes, build succeeds.
- [ ] Serve SSR build locally, check every route in the browser pane (light + dark, 375px) against Review Focus 3–4.
- [ ] Commit `chore(content): run content guard before build`, push (app flow → dev), watch rollout, give Kian the promote PR.
