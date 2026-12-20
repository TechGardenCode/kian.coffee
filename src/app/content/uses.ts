export interface UsesGroup {
  readonly heading: string;
  readonly note: string;
  readonly items: readonly UsesItem[];
}

export interface UsesItem {
  readonly name: string;
  readonly detail: string;
}

/**
 * /uses: only real items. Add a group back (desk setup, coffee gear) once its
 * items are known; never ship a placeholder row.
 */
export const USES: readonly UsesGroup[] = [
  {
    heading: 'Editor + coding',
    note: 'Where most hours go',
    items: [
      { name: 'Claude Code', detail: 'Pair for most of my work, with project skills and hooks that keep it inside the guardrails.' },
      { name: 'VS Code', detail: 'Editor of record, for when a tool needs a real IDE.' },
      { name: 'Warp', detail: 'Terminal with command history I actually trust.' },
      { name: 'gh CLI', detail: 'PRs, issues and CI from the terminal. The browser is too slow.' },
    ],
  },
  {
    heading: 'Homelab hardware',
    note: 'Two sites, mostly small and quiet',
    items: [
      { name: 'HP EliteDesk 800 G4 ×3', detail: 'Bare-metal Talos, the prod cluster at home. No hypervisor in the way.' },
      { name: 'Minisforum HX90 + BD795i ×2', detail: 'Proxmox hosts for the core and dev clusters.' },
      { name: 'Dell PowerEdge', detail: 'The second site: its prod cluster runs here as VMs.' },
      { name: 'Raspberry Pi 5 ×2', detail: 'One for DNS and the reverse proxy, one for Home Assistant.' },
      { name: 'TrueNAS ×2', detail: 'One per site. Files and backups at home, the nightly off-site copy at the other.' },
      { name: 'UniFi', detail: 'Routing, switching, VLANs and the VPN between sites.' },
    ],
  },
  {
    heading: 'Infra + ops toolbelt',
    note: 'What lives in the terminal',
    items: [
      { name: 'talosctl', detail: 'The only way to talk to Talos. No SSH, no shell.' },
      { name: 'kubectl + k9s', detail: 'Day-to-day cluster driving; k9s when I need to see five things at once.' },
      { name: 'ArgoCD', detail: 'Applies whatever is in git. The UI is for watching, not changing.' },
      { name: 'Ansible', detail: 'Everything that isn’t Kubernetes, including how those hosts update.' },
      { name: 'Overwatch', detail: 'My own monitoring app. Logs, metrics, traces and alerts in one place.' },
      { name: 'Bitwarden Secrets Manager', detail: 'The one source of truth for secrets, synced into the clusters.' },
    ],
  },
];
