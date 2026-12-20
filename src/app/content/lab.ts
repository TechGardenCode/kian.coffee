export interface LabStat {
  readonly value: string;
  readonly label: string;
}

export interface LabStackGroup {
  readonly heading: string;
  readonly note: string;
  readonly items: readonly string[];
}

export interface LabPrinciple {
  readonly title: string;
  readonly body: string;
}

// Plain facts, not boasts. No IPs, host names, site codes or repo paths on
// purpose: the public page shows design, not topology.
export const LAB_STATS: readonly LabStat[] = [
  { value: '2', label: 'sites, joined by a site-to-site VPN' },
  { value: '4', label: 'Talos Kubernetes clusters: core, dev, and a prod at each site' },
  { value: '1', label: 'git repo that every cluster syncs from' },
  { value: '0', label: 'inbound ports open for web traffic' },
];

export const LAB_PRINCIPLES: readonly LabPrinciple[] = [
  {
    title: 'Git is the only way in',
    body: 'Every change to a cluster is a commit, and ArgoCD applies it. Image tags are moved by one bot that reconciles every app from its repo, so two deploys can never race each other. Dev updates on its own; prod moves only when I merge a promotion PR. Yes, a one-line fix still needs a PR. I’m fine with that.',
  },
  {
    title: 'A second site that can take over',
    body: 'The second site runs its own prod cluster, and this site is served from both. A small cloud server takes public traffic when home goes dark, and I drill that failover instead of assuming it works. The drills keep finding things to fix. I picked a standby over one cluster stretched across two sites: a stretched cluster turns a slow VPN link into an outage.',
  },
  {
    title: 'Data lives in apps that copy themselves',
    body: 'Databases keep their own replicas, and they are moving onto local disks one cluster at a time. Kubernetes only runs apps that can copy their own data. Anything that can’t lives on a VM managed by Ansible. I looked at distributed storage and said no: it adds a system to babysit, and what it protects against was already handled. Backups leave the building every night, pulled by the other site so a compromised host can’t delete them.',
  },
  {
    title: 'Updates that undo themselves',
    body: 'Hosts outside Kubernetes (DNS, the reverse proxy, game servers) pick up new versions when a change merges, check that they still work, and roll back on their own if not. Failures ping me in Discord. Updates I have to remember to do don’t happen, so the goal is that nothing depends on me remembering.',
  },
];

export const LAB_STACK: readonly LabStackGroup[] = [
  {
    heading: 'Hardware',
    note: 'Small, quiet, and mostly second-hand',
    items: [
      'HP EliteDesk (bare-metal prod)',
      'Minisforum mini PCs (Proxmox)',
      'Dell PowerEdge (second site)',
      'Raspberry Pi',
      'TrueNAS, one per site',
      'UniFi networking',
    ],
  },
  {
    heading: 'Operating system + Kubernetes',
    note: 'Immutable OS, no SSH into nodes',
    items: ['Talos Linux', 'Kubernetes', 'Proxmox', 'MetalLB', 'Envoy Gateway', 'Gateway API'],
  },
  {
    heading: 'Platform services',
    note: 'What every app gets without asking',
    items: [
      'ArgoCD',
      'Keycloak',
      'cert-manager',
      'external-dns',
      'Technitium DNS',
      'CloudNativePG',
      'Dragonfly',
      'External Secrets Operator',
      'Bitwarden Secrets Manager',
    ],
  },
  {
    heading: 'Observability',
    note: 'One app I built, on open standards',
    items: ['Overwatch', 'OpenTelemetry Collector', 'ClickHouse', 'Discord alerts'],
  },
  {
    heading: 'Delivery',
    note: 'Push the app repo, merge to promote',
    items: ['GitHub Actions', 'ghcr.io', 'GitHub App reconciler', 'Renovate', 'Ansible'],
  },
  {
    heading: 'Apps running here',
    note: 'Shipped from my own repos',
    items: ['kian.coffee', 'Hausparty', 'Overwatch', 'Pelican + Wings (game servers)'],
  },
];
