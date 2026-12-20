import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  KcPageMarketing,
  KcPageHero,
  KcPageSection,
  KcPageBand,
  KcPageFooterCta,
  KcPageAnchorNav,
  type KcPageAnchorNavSection,
} from '@kian.coffee/beans';
import { RevealDirective } from '../../shared/motion/reveal.directive';
import { EyebrowComponent } from '../../shared/ui/eyebrow.component';
import { MetricComponent } from '../../shared/ui/metric.component';
import { ChipComponent } from '../../shared/ui/chip.component';
import { LinkArrowComponent } from '../../shared/ui/link-arrow.component';
import { SeoService } from '../../shared/seo/seo.service';
import { PlatformStackDiagram } from './diagrams/platform-stack.diagram';
import { GitOpsFlowDiagram } from './diagrams/gitops-flow.diagram';
import { HardwareTopologyDiagram } from './diagrams/hardware-topology.diagram';
import { NetworkTopologyDiagram } from './diagrams/network-topology.diagram';
import { HaRedundancyDiagram } from './diagrams/ha-redundancy.diagram';
import { LAB_STATS, LAB_STACK, LAB_PRINCIPLES } from '../../content/lab';
import { LAB_HOST_GROUPS, LAB_HOST_COUNT } from '../../content/lab.generated';

@Component({
  selector: 'app-lab',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterLink,
    RevealDirective,
    EyebrowComponent,
    MetricComponent,
    ChipComponent,
    LinkArrowComponent,
    KcPageMarketing,
    KcPageHero,
    KcPageSection,
    KcPageBand,
    KcPageFooterCta,
    KcPageAnchorNav,
    PlatformStackDiagram,
    GitOpsFlowDiagram,
    HardwareTopologyDiagram,
    NetworkTopologyDiagram,
    HaRedundancyDiagram,
  ],
  template: `
    <kc-page-marketing>
      <kc-page-anchor-nav slot="anchor-nav" [sections]="sections" heading="On this page" />

      <kc-page-hero>
        <app-eyebrow label="/lab" index="03" />
        <h1
          appReveal
          class="font-display text-5xl md:text-7xl leading-[1.05] tracking-tight text-ink-900 dark:text-foam"
        >
          The rack under the desk,<br />
          <span class="text-accent">run like a cloud provider.</span>
        </h1>
        <p appReveal class="max-w-2xl font-sans text-lg leading-relaxed text-ink-700 dark:text-taupe">
          Four Kubernetes clusters across two sites, all declared in one
          git repo and delivered by ArgoCD. Watched by Overwatch, a
          monitoring app I built because I stopped opening Grafana. This
          site is served from it. Below is how it's put together, and
          why I made the calls I made.
        </p>
      </kc-page-hero>


      <kc-page-band variant="metric">
        @for (stat of stats; track stat.label) {
          <app-metric [value]="stat.value" [label]="stat.label" />
        }
      </kc-page-band>

      <kc-page-section
        anchor="directions"
        title="Architecture directions."
        kicker="And what each one cost"
        headRule
      >
        <app-eyebrow slot="eyebrow" label="How it's designed" index="01" />
        <p appReveal class="mb-10 max-w-3xl font-sans text-body-md leading-relaxed text-ink-700 dark:text-taupe">
          Four decisions shape most of the lab. Each one gave something
          up, and that's written down too.
        </p>
        <div appReveal class="grid gap-6 md:grid-cols-2">
          @for (principle of principles; track principle.title) {
            <article class="rounded-xl border border-crema/80 bg-cream-100/40 p-6 dark:border-roast-700 dark:bg-roast-900/40">
              <h3 class="font-display text-xl text-ink-900 dark:text-foam mb-3">{{ principle.title }}</h3>
              <p class="font-sans text-body-md leading-relaxed text-ink-700 dark:text-taupe">
                {{ principle.body }}
              </p>
            </article>
          }
        </div>
      </kc-page-section>

      <kc-page-section
        anchor="stack"
        title="Five layers, one focal plane."
        kicker="Infrastructure → workloads"
        headRule
      >
        <app-eyebrow slot="eyebrow" label="Diagram 01" index="02" />
        <p appReveal class="mb-10 max-w-3xl font-sans text-body-md leading-relaxed text-ink-700 dark:text-taupe">
          Five layers between bare metal and a running pod. Every one of them
          is boring, which is the point. Adding a new app on top barely touches
          the stack below.
        </p>
        <div appReveal class="diagram-frame">
          <app-platform-stack-diagram />
        </div>
      </kc-page-section>

      <kc-page-section
        anchor="delivery"
        title="How a commit becomes a pod."
        kicker="GitOps end-to-end"
        headRule
      >
        <app-eyebrow slot="eyebrow" label="Diagram 02" index="03" />
        <p appReveal class="mb-10 max-w-3xl font-sans text-body-md leading-relaxed text-ink-700 dark:text-taupe">
          Every app ships the same way. Push to main and CI builds an
          image. One bot moves the tag in the homelab repo, and ArgoCD
          rolls it out to dev. Prod gets a promotion PR that I still
          merge by hand.
        </p>
        <div appReveal class="diagram-frame">
          <app-gitops-flow-diagram />
        </div>
      </kc-page-section>

      <kc-page-section
        anchor="hardware"
        title="What runs where, physically."
        kicker="Three tiers at home, a smaller copy at the second site"
        headRule
      >
        <app-eyebrow slot="eyebrow" label="Diagram 03" index="04" />
        <p appReveal class="mb-10 max-w-3xl font-sans text-body-md leading-relaxed text-ink-700 dark:text-taupe">
          Production at home runs straight on bare-metal EliteDesks, so
          there's no hypervisor in the critical path. Proxmox hosts carry
          the core and dev clusters as VMs. DNS, the reverse proxy and
          storage sit on a Raspberry Pi and a NAS. The second site is a
          single rack server running its prod cluster as VMs, plus the
          NAS that holds the off-site backups.
        </p>
        <div appReveal class="diagram-frame">
          <app-hardware-topology-diagram />
        </div>
      </kc-page-section>

      <kc-page-section
        anchor="network"
        title="Segmented by trust."
        kicker="Segmentation by trust tier"
        headRule
      >
        <app-eyebrow slot="eyebrow" label="Diagram 04" index="05" />
        <p appReveal class="mb-10 max-w-3xl font-sans text-body-md leading-relaxed text-ink-700 dark:text-taupe">
          Web traffic only comes in through a Cloudflare Tunnel that
          dials out, so no web service has an inbound port. Networks are
          split by how much I trust what's on them. The lab can't start a
          connection to my personal devices at all, and the game servers
          can only reach the handful of things they need. Pod-level walls
          inside the clusters are next.
        </p>
        <div appReveal class="diagram-frame">
          <app-network-topology-diagram />
        </div>
      </kc-page-section>

      <kc-page-section
        anchor="ha"
        title="What's replicated, what isn't (yet)."
        kicker="Redundant today vs. single-instance today"
        headRule
      >
        <app-eyebrow slot="eyebrow" label="Diagram 05" index="06" />
        <p appReveal class="mb-10 max-w-3xl font-sans text-body-md leading-relaxed text-ink-700 dark:text-taupe">
          The left column is already redundant. The right column still
          runs as a single instance, with the next step for each.
        </p>
        <div appReveal class="diagram-frame">
          <app-ha-redundancy-diagram />
        </div>
      </kc-page-section>

      <kc-page-section
        anchor="nodes"
        title="The hosts, by role."
        [kicker]="hostCountKicker"
        headRule
      >
        <app-eyebrow slot="eyebrow" label="The roster" index="07" />
        <p appReveal class="mb-10 max-w-3xl font-sans text-body-md leading-relaxed text-ink-700 dark:text-taupe">
          Generated from the Ansible inventory at build time, so it
          tracks what's actually deployed. Talos nodes aren't in it:
          they have no SSH and are managed through their own API.
        </p>

        <div appReveal class="grid gap-6 md:grid-cols-2">
          @for (group of hostGroups; track group.id) {
            <article class="rounded-xl border border-crema/80 bg-cream-100/40 p-6 dark:border-roast-700 dark:bg-roast-900/40">
              <div class="flex items-baseline justify-between gap-4 mb-3">
                <h3 class="font-display text-xl text-ink-900 dark:text-foam">{{ group.label }}</h3>
                <span class="label-sm tabular text-ink-700 dark:text-taupe">×{{ group.count }}</span>
              </div>
              <p class="font-sans text-sm leading-relaxed text-ink-700 dark:text-taupe">
                {{ group.description }}
              </p>
            </article>
          }
        </div>
      </kc-page-section>

      <kc-page-section
        anchor="stack-breakdown"
        title="The stack, in words."
        kicker="Full named-service inventory"
        headRule
      >
        <app-eyebrow slot="eyebrow" label="Named tools" index="08" />
        <div class="grid gap-10 md:grid-cols-2">
          @for (group of stack; track group.heading) {
            <div appReveal class="flex flex-col gap-3">
              <h3 class="font-display text-xl text-ink-900 dark:text-foam">{{ group.heading }}</h3>
              <p class="font-sans text-sm leading-relaxed text-ink-700 dark:text-taupe max-w-prose">
                {{ group.note }}
              </p>
              <div class="flex flex-wrap gap-2 pt-1">
                @for (item of group.items; track item) {
                  <app-chip>{{ item }}</app-chip>
                }
              </div>
            </div>
          }
        </div>
      </kc-page-section>

      <kc-page-footer-cta>
        <div slot="prose" appReveal class="max-w-xl flex flex-col gap-4">
          <app-eyebrow label="Keep reading" index="09" />
          <h2 class="font-display text-3xl md:text-4xl leading-tight tracking-tight text-ink-900 dark:text-foam">
            The homelab repo is public on GitHub.
          </h2>
          <p class="font-sans text-body-md leading-relaxed text-ink-700 dark:text-taupe">
            Every K8s manifest, ArgoCD Application, and GitOps workflow that
            ships a deploy lives there.
          </p>
        </div>
        <ng-container slot="arrows">
          <app-link-arrow href="https://github.com/TechGardenCode/homelab" [external]="true">
            github.com/TechGardenCode/homelab
          </app-link-arrow>
          <a routerLink="/projects" class="link-flourish label text-ink-700 dark:text-taupe">
            or the side projects →
          </a>
        </ng-container>
      </kc-page-footer-cta>
    </kc-page-marketing>
  `,
})
export class LabComponent implements OnInit {
  private readonly seo = inject(SeoService);
  readonly stats = LAB_STATS;
  readonly stack = LAB_STACK;
  readonly principles = LAB_PRINCIPLES;
  readonly hostGroups = LAB_HOST_GROUPS;
  readonly hostCountKicker = `${LAB_HOST_COUNT} hosts managed by Ansible`;

  readonly sections: readonly KcPageAnchorNavSection[] = [
    { id: 'directions', label: 'Directions' },
    { id: 'stack', label: 'Stack' },
    { id: 'delivery', label: 'Delivery' },
    { id: 'hardware', label: 'Hardware' },
    { id: 'network', label: 'Network' },
    { id: 'ha', label: 'HA' },
    { id: 'nodes', label: 'Nodes' },
    { id: 'stack-breakdown', label: 'Stack breakdown' },
  ];

  ngOnInit(): void {
    this.seo.apply({
      title: 'Lab',
      description:
        'Four Kubernetes clusters across two sites, run from one git repo and watched by Overwatch, a monitoring app I built. The decisions behind it and what each one cost.',
      path: '/lab',
    });
  }
}
