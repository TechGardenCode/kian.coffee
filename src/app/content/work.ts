export interface WorkRef {
  readonly label: string;
  readonly href: string;
}

/**
 * One role. Company, title and range always render. Every other field is
 * optional and renders only when filled, so a half-written outline never shows
 * up as empty headings or placeholder text on the live site.
 *
 * Writing rule (see docs/superpowers/specs/2026-12-20-content-rewrite-design.md):
 * show what you decided and what it cost, not numbers as boasts.
 */
export interface WorkRole {
  readonly company: string;
  readonly title: string;
  readonly range: string;
  /** One or two sentences: what you owned and for whom. */
  readonly scope?: string;
  /** The hard problems you were handed, one line each. */
  readonly problems?: readonly string[];
  /** Calls you made and what each one traded off, one line each. */
  readonly decisions?: readonly string[];
  /** Skills this role shows, as short chips. */
  readonly skills?: readonly string[];
  /** Public write-ups, talks, repos. */
  readonly refs?: readonly WorkRef[];
}

// Outline for Kian: uncomment a field to publish it. Leave it commented until
// it's true and written. Each prompt says what the field should answer.
export const WORK: readonly WorkRole[] = [
  {
    range: '2023 — present',
    company: 'Mastercard',
    title: 'Lead Software Engineer',
    // scope: 'What do you own now, across which teams? What changed since 2023?',
    // problems: ['The AI foundations work: what was broken or missing before?', 'The customer-facing AI product: what problem did it solve?', 'The design system: why did teams need one?'],
    // decisions: ['A call you made and what it cost', 'One you would make differently now'],
    // skills: ['Architecture', 'Design systems', 'AI tooling', 'Exec communication'],
    // refs: [{ label: 'Talk or write-up', href: 'https://…' }],
  },
  {
    range: '2020 — 2023',
    company: 'Mastercard',
    title: 'Senior Software Engineer',
    // scope: 'The data pipeline and the internal portal: what you owned end to end.',
    // problems: ['Burst traffic against a hard deadline', 'Access across many services and roles', 'A frontend monolith that was hard to upgrade'],
    // decisions: ['Scale ahead of bursts, not after them: cost was idle capacity', 'Micro frontends: what you gained and what got harder'],
    // skills: ['Kafka', 'Spark', 'Spring Boot', 'RBAC', 'Micro frontends'],
  },
  {
    range: '2019 — 2020',
    company: 'Conseqta Technology',
    title: 'Software Engineer',
    // scope: 'Full stack at a small startup: infra, backend and UI.',
    // problems: ['AngularJS and a monolith to modernize', 'No repeatable deploys'],
    // decisions: ['Migrate in place vs rewrite', 'GitOps for deploys across on-prem and cloud'],
    // skills: ['Angular', 'Spring Boot', 'Kubernetes', 'GitOps'],
  },
  {
    range: 'Summer 2018',
    company: 'IBM Watson',
    title: 'Software Engineer Intern',
    // scope: 'What you built that summer.',
  },
];
