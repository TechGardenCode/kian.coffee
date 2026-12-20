export interface NowFocus {
  readonly heading: string;
  readonly body: string;
}

/** Update this date whenever the focus list changes. Printed on the page so
 *  visitors know how recent the snapshot is. */
export const NOW_UPDATED_ISO = '2026-12-20';
export const NOW_LOCATION = 'Arlington, VA';
export const NOW_LEADE = `A short snapshot of what I'm focused on right now. Not every project.
Just the stuff that would actually come up in conversation. This page goes
stale faster than anything else on the site, so check the date at the top.`;

/**
 * /now focus blocks. A block with `hidden: true` stays out of the page until
 * it's written; drop the flag to publish it.
 */
const ALL_FOCUS: readonly (NowFocus & { readonly hidden?: boolean })[] = [
  {
    heading: 'At work',
    // Kian: what you're focused on at Mastercard now, in two or three sentences.
    body: '',
    hidden: true,
  },
  {
    heading: 'In the lab',
    body: `Next up: walls between pods. Cilium will take over the cluster
networking on all four clusters, in audit mode until the flow logs show
nothing would break. Alongside that, databases are moving off shared
storage onto local disks, one cluster at a time.`,
  },
  {
    heading: 'Building',
    body: `Overwatch, my monitoring app. It shows what's wrong today. Next
it should say how to fix it, and then do the fix itself behind guardrails.
Hosts already update and roll back on their own; Kubernetes is next.`,
  },
  {
    heading: 'Off-keyboard',
    body: `Coffee in the morning. Cat in the afternoon. Fantasy novel at
night. The occasional run-in with the smoke alarm when I get ambitious in the
kitchen.`,
  },
];

export const NOW_FOCUS: readonly NowFocus[] = ALL_FOCUS.filter((f) => !f.hidden);
