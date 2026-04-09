export type NavLeaf = { label: string; href: string };
export type NavGroup = { label: string; href?: string; children: NavLeaf[] };
export type NavSection = { label: string; href: string; accent: string; children: NavGroup[] };

export const navTree: NavSection[] = [
  {
    label: 'Skills',
    href: '/the-onramp/skills',
    accent: 'var(--accent-skills)',
    children: [
      {
        label: 'Phase 1: Foundation',
        href: '/the-onramp/skills/phase-1',
        children: [
          { label: 'Food', href: '/the-onramp/skills/phase-1/food' },
          { label: 'Water', href: '/the-onramp/skills/phase-1/water' },
          { label: 'Energy', href: '/the-onramp/skills/phase-1/energy' },
          { label: 'Waste', href: '/the-onramp/skills/phase-1/waste' },
          { label: 'Construction', href: '/the-onramp/skills/phase-1/construction' },
        ],
      },
      {
        label: 'Phase 2: Intermediate',
        href: '/the-onramp/skills/phase-2',
        children: [
          { label: 'Food', href: '/the-onramp/skills/phase-2/food' },
          { label: 'Water', href: '/the-onramp/skills/phase-2/water' },
          { label: 'Energy', href: '/the-onramp/skills/phase-2/energy' },
          { label: 'Construction', href: '/the-onramp/skills/phase-2/construction' },
        ],
      },
      {
        label: 'Phase 3: Advanced',
        href: '/the-onramp/skills/phase-3',
        children: [
          { label: 'Food', href: '/the-onramp/skills/phase-3/food' },
          { label: 'Water', href: '/the-onramp/skills/phase-3/water' },
          { label: 'Energy', href: '/the-onramp/skills/phase-3/energy' },
          { label: 'Construction', href: '/the-onramp/skills/phase-3/construction' },
          { label: 'Governance', href: '/the-onramp/skills/phase-3/governance' },
        ],
      },
    ],
  },
  {
    label: 'Community',
    href: '/the-onramp/community',
    accent: 'var(--accent-community)',
    children: [
      {
        label: 'Formation track',
        children: [
          { label: 'Finding your people', href: '/the-onramp/community/finding-your-people' },
          { label: 'Building trust', href: '/the-onramp/community/building-trust' },
          { label: 'Alignment conversations', href: '/the-onramp/community/alignment-conversations' },
          { label: 'The forming group', href: '/the-onramp/community/the-forming-group' },
          { label: 'Governance models', href: '/the-onramp/community/governance-models' },
          { label: 'Health and care', href: '/the-onramp/community/health-and-care' },
        ],
      },
    ],
  },
  {
    label: 'Soft skills',
    href: '/the-onramp/soft-skills',
    accent: 'var(--accent-soft)',
    children: [
      {
        label: 'Interpersonal tools',
        children: [
          { label: 'Nonviolent communication', href: '/the-onramp/soft-skills/nonviolent-communication' },
          { label: 'Consensus facilitation', href: '/the-onramp/soft-skills/consensus-facilitation' },
          { label: 'Conflict resolution', href: '/the-onramp/soft-skills/conflict-resolution' },
          { label: 'Meeting management', href: '/the-onramp/soft-skills/meeting-management' },
          { label: 'Emotional intelligence', href: '/the-onramp/soft-skills/emotional-intelligence' },
        ],
      },
    ],
  },
  {
    label: 'Cottage economy',
    href: '/the-onramp/cottage-economy',
    accent: 'var(--accent-cottage)',
    children: [
      {
        label: 'Phase 1: Individual income',
        href: '/the-onramp/cottage-economy/phase-1',
        children: [
          { label: 'Validating what you make', href: '/the-onramp/cottage-economy/phase-1/validation' },
          { label: 'Pricing for sustainability', href: '/the-onramp/cottage-economy/phase-1/pricing' },
          { label: 'Legal basics', href: '/the-onramp/cottage-economy/phase-1/legal' },
          { label: 'Sales channels', href: '/the-onramp/cottage-economy/phase-1/channels' },
          { label: 'Reinvesting in your craft', href: '/the-onramp/cottage-economy/phase-1/reinvestment' },
        ],
      },
      {
        label: 'Phase 2: Group income',
        href: '/the-onramp/cottage-economy/phase-2',
        children: [
          { label: 'Collective production', href: '/the-onramp/cottage-economy/phase-2/collective-production' },
          { label: 'Cooperative structures', href: '/the-onramp/cottage-economy/phase-2/cooperative-structures' },
          { label: 'Shared brand', href: '/the-onramp/cottage-economy/phase-2/brand' },
          { label: 'CSA and subscriptions', href: '/the-onramp/cottage-economy/phase-2/subscription' },
        ],
      },
      {
        label: 'Phase 3: Community identity',
        href: '/the-onramp/cottage-economy/phase-3',
        children: [
          { label: 'Signature product or craft', href: '/the-onramp/cottage-economy/phase-3/signature' },
          { label: 'Community brand', href: '/the-onramp/cottage-economy/phase-3/identity' },
          { label: 'Apprenticeship as product', href: '/the-onramp/cottage-economy/phase-3/apprenticeship' },
          { label: 'Specialize vs. diversify', href: '/the-onramp/cottage-economy/phase-3/strategy' },
          { label: 'Reinvestment at community scale', href: '/the-onramp/cottage-economy/phase-3/reinvestment' },
        ],
      },
    ],
  },
  {
    label: 'Health',
    href: '/the-onramp/health',
    accent: 'var(--accent-health)',
    children: [
      {
        label: 'Phase 1: Household preparedness',
        href: '/the-onramp/health/phase-1',
        children: [
          { label: 'First aid and CPR', href: '/the-onramp/health/phase-1/first-aid' },
          { label: 'Home herb garden', href: '/the-onramp/health/phase-1/herbalism' },
          { label: 'Nutrition and food as medicine', href: '/the-onramp/health/phase-1/nutrition' },
          { label: 'Mental health first aid', href: '/the-onramp/health/phase-1/mental-health' },
          { label: 'Home pharmacy', href: '/the-onramp/health/phase-1/preparedness' },
          { label: 'Knowing when to refer out', href: '/the-onramp/health/phase-1/referral' },
        ],
      },
      {
        label: 'Phase 2: Deeper preparation',
        href: '/the-onramp/health/phase-2',
        children: [
          { label: 'Wilderness medicine', href: '/the-onramp/health/phase-2/wilderness-medicine' },
          { label: 'Expanded herbalism', href: '/the-onramp/health/phase-2/herbalism-advanced' },
          { label: 'Preventive health systems', href: '/the-onramp/health/phase-2/prevention' },
          { label: 'Health record-keeping', href: '/the-onramp/health/phase-2/records' },
        ],
      },
    ],
  },
  {
    label: 'Resources',
    href: '/the-onramp/resources',
    accent: 'var(--accent-resources)',
    children: [
      {
        label: 'Library',
        children: [
          { label: 'Books', href: '/the-onramp/resources/books' },
          { label: 'Videos', href: '/the-onramp/resources/videos' },
          { label: 'Workshops', href: '/the-onramp/resources/workshops' },
          { label: 'Communities to visit', href: '/the-onramp/resources/communities' },
        ],
      },
    ],
  },
];
