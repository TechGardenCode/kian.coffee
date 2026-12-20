export interface ProjectEntry {
  readonly title: string;
  readonly eyebrow: string;
  /** 1–2 sentence narrative. CV-sourced where possible; placeholder otherwise. */
  readonly summary: string;
  readonly stack: readonly string[];
  readonly links?: readonly ProjectLink[];
}

export interface ProjectLink {
  readonly label: string;
  readonly href: string;
  readonly external?: boolean;
}

export interface ProjectGroup {
  readonly heading: string;
  readonly note: string;
  readonly projects: readonly ProjectEntry[];
}

/**
 * Side projects and shipped apps. Each summary is problem → decision → what it
 * cost. Only things that are running today; no numbers as boasts, no topology.
 */
export const PROJECT_GROUPS: readonly ProjectGroup[] = [
  {
    heading: 'The platform',
    note: 'Two sites, run like a small cloud provider.',
    projects: [
      {
        title: 'A cloud across two sites',
        eyebrow: 'Platform · Kubernetes',
        summary: `Four Talos clusters, one git repo, ArgoCD applying it. The second
site runs its own prod and takes over when home goes dark, with a rented server
in front for public traffic. I chose a standby over one cluster stretched
across both sites, because a stretched cluster turns a slow VPN into an outage.`,
        stack: ['Talos', 'Kubernetes', 'ArgoCD', 'Proxmox', 'Ansible'],
        links: [
          { label: 'See it on /lab', href: '/lab' },
          { label: 'Source', href: 'https://github.com/TechGardenCode/homelab', external: true },
        ],
      },
      {
        title: 'A network that matches its diagram',
        eyebrow: 'Security · Networking',
        summary: `I audited the firewall against my own docs and found the rules on
paper weren't the rules in place. So I rebuilt them from what each network
actually needs, tested each block, and wrote down how to undo it. Now the lab
can't reach my personal devices at all. Pod-level isolation inside the clusters
is next, in audit mode first so it can't break anything on day one.`,
        stack: ['UniFi', 'VLANs', 'WireGuard', 'Cloudflare Tunnel', 'Cilium (next)'],
      },
      {
        title: 'Backups that leave the building',
        eyebrow: 'Storage · Durability',
        summary: `Databases dump every hour and the NAS at the second site pulls a
copy every night. It pulls instead of being pushed to, so a compromised host at
home has no way to delete the off-site copy. The price is a day of lag on the
off-site copy, which is fine for a homelab.`,
        stack: ['TrueNAS', 'ZFS replication', 'CloudNativePG', 'pg_dump'],
      },
    ],
  },
  {
    heading: 'Built for the lab',
    note: 'Tools I wrote or wired up because nothing off the shelf fit.',
    projects: [
      {
        title: 'Overwatch',
        eyebrow: 'Observability · Full stack',
        summary: `I ran the usual Grafana stack and never opened it. So I replaced
all of it with one app: OpenTelemetry collectors everywhere,
ClickHouse to store it, and a Spring Boot + Angular UI built around what I
actually do when something breaks. Alerts land in Discord. Building my own
meant owning every bug, and I decided that beat owning dashboards I ignored.`,
        stack: ['Spring Boot', 'Angular', 'ClickHouse', 'OpenTelemetry', 'PostgreSQL'],
      },
      {
        title: 'Hosts that update and roll back on their own',
        eyebrow: 'Automation · Ansible',
        summary: `Kubernetes apps already updated themselves, but DNS, the reverse
proxy and the game servers waited on me to remember. Now a merged change rolls
them forward with Ansible, checks they still answer, and rolls back if not.
Failures tag me in Discord; successes stay quiet.`,
        stack: ['Ansible', 'GitHub Actions', 'Renovate', 'Discord'],
      },
      {
        title: 'One sign-in across every app',
        eyebrow: 'Identity · Keycloak',
        summary: `Every app that needs a login goes through one Keycloak, run by
the official operator, with each realm's settings kept in git
and reconciled on every sync, so the live config can't drift from the repo.
Adding auth to a new app is now a single PR.`,
        stack: ['Keycloak', 'OIDC', 'Envoy Gateway', 'keycloak-config-cli'],
      },
    ],
  },
  {
    heading: 'Apps that ship from it',
    note: 'Same pipeline as everything else: push the repo, merge to promote.',
    projects: [
      {
        title: 'kian.coffee',
        eyebrow: 'This site',
        summary: `Angular with server-side rendering, styled with a small design
system I wrote for it (it has its own page at /beans). Served from both sites,
so if this loaded, at least one of them is up.`,
        stack: ['Angular', 'SSR', 'Tailwind v4', 'ArgoCD'],
        links: [
          { label: 'The design system', href: '/beans' },
          { label: 'Source', href: 'https://github.com/TechGardenCode/kian.coffee', external: true },
        ],
      },
      {
        title: 'Hausparty',
        eyebrow: 'Next.js · Postgres',
        summary: `A content-discovery app fed by a staged ingestion pipeline.
Postgres holds what has to last; Dragonfly
handles cache and rate limits, and fails open so a cache outage doesn't take
the site with it.`,
        stack: ['Next.js', 'CloudNativePG', 'Dragonfly', 'Kubernetes'],
        links: [
          { label: 'Source', href: 'https://github.com/TechGardenCode/hausparty', external: true },
        ],
      },
      {
        title: 'Game servers for friends',
        eyebrow: 'Pelican + Wings',
        summary: `The panel runs in the cluster; the game servers run on their own
hosts on a network that can only reach what it needs. Friends start their own
servers without texting me, and worlds are backed up every night.`,
        stack: ['Pelican', 'Wings', 'Docker'],
      },
    ],
  },
];
