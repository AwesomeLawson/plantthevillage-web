export type SoftSkillPage = {
  slug: string;
  title: string;
  overview: string;
  sections: { heading: string; body: string }[];
  related: { label: string; href: string }[];
};

export const softSkillPages: SoftSkillPage[] = [
  {
    slug: 'nonviolent-communication',
    title: 'Nonviolent communication',
    overview:
      'Marshall Rosenberg\'s framework teaches a specific pattern of speech and listening: observe without evaluating, identify feelings, identify the underlying needs, and make clear requests. It sounds mechanical at first and becomes natural with practice. The core insight, that most conflict is needs-based, not character-based, changes how you hear disagreement.',
    sections: [
      {
        heading: 'The four components',
        body: 'Observation (not evaluation): "You\'ve been late to the last three meetings" not "You\'re irresponsible." Feeling: "I feel frustrated" not "I feel like you don\'t care." Need: "I need reliability in our planning process." Request (specific, positive, present): "Would you be willing to let me know 24 hours in advance if you can\'t make the next meeting?" Each component requires practice. Most people collapse observation and evaluation, or skip need and go straight to demand.',
      },
      {
        heading: 'Empathic listening',
        body: 'NVC is as much a listening framework as a speaking one. Empathic listening means guessing at the other person\'s feelings and needs and checking: "Are you feeling disappointed because you needed to be heard about this before a decision was made?" This kind of reflection, when genuine, creates connection and de-escalation faster than almost any other approach.',
      },
      {
        heading: 'Daily practice',
        body: 'The fastest way to learn NVC is a practice group: 6–10 people who meet weekly to roleplay difficult conversations. The Center for Nonviolent Communication (cnvc.org) maintains a directory of certified trainers and practice groups. A weekend workshop with a skilled trainer is worth several months of reading.',
      },
    ],
    related: [
      { label: 'Consensus facilitation', href: '/the-onramp/soft-skills/consensus-facilitation' },
      { label: 'Conflict resolution', href: '/the-onramp/soft-skills/conflict-resolution' },
      { label: 'Community: building trust', href: '/the-onramp/community/building-trust' },
    ],
  },
  {
    slug: 'consensus-facilitation',
    title: 'Consensus facilitation',
    overview:
      'A good facilitator does four things: ensures all voices are heard, keeps the discussion focused on the question at hand, identifies emerging agreement or disagreement, and manages the process when someone blocks or stands aside. These are learnable skills, not personality traits. The best facilitators are usually not the most charismatic people in the room.',
    sections: [
      {
        heading: 'Core facilitation moves',
        body: 'Going around (structured turn-taking that surfaces all perspectives before discussion). Fishbowl (a small group discusses while others observe, then switch). Stacking (a queue system that allows complex discussions without constant interruption). Temperature checks (quick non-binding reads of the room before a formal decision). Parking lot (capturing off-topic items to address later rather than letting them derail the agenda).',
      },
      {
        heading: 'Managing the block',
        body: 'In consensus models, a genuine block should be rare, it\'s a statement that a proposed decision violates the blocker\'s fundamental values or the group\'s principles. Before anyone blocks, the facilitator should ask: "Can you say more about your concern? Is there a modification that would address it?" Most potential blocks resolve into stands-aside or friendly amendments when explored carefully.',
      },
      {
        heading: 'Gradients of agreement',
        body: 'Sam Kaner\'s gradients model is the most useful practical tool: a scale from "endorsement" through "support," "stand aside," "abstain," and "formal block." Using this scale (instead of binary yes/no) reveals the actual level of support for a proposal and surfaces reservations before they become resentments.',
      },
    ],
    related: [
      { label: 'Nonviolent communication', href: '/the-onramp/soft-skills/nonviolent-communication' },
      { label: 'Conflict resolution', href: '/the-onramp/soft-skills/conflict-resolution' },
      { label: 'Meeting management', href: '/the-onramp/soft-skills/meeting-management' },
    ],
  },
  {
    slug: 'conflict-resolution',
    title: 'Conflict resolution',
    overview:
      'Unresolved conflict is the most common reason intentional communities dissolve. The goal of conflict resolution is not to eliminate disagreement, it\'s to create enough safety and skill that disagreements surface and resolve before becoming damaging. Most of what makes this work is attitude, not technique: genuine curiosity about the other person\'s experience, and the belief that resolution is possible.',
    sections: [
      {
        heading: 'The basic process',
        body: 'Create a safe space for both parties: a private meeting, a neutral location, a time when neither is rushed or triggered. Listen first, both parties speak without interruption while the mediator listens for feelings and needs. Reflect back: "What I\'m hearing is..." Reframe positions as interests: "You want X" becomes "You need X because Y." Guide toward mutually acceptable solutions that address the underlying needs rather than the surface positions.',
      },
      {
        heading: 'Internal mediation vs external',
        body: 'Communities benefit from having 2–3 trained internal mediators who can facilitate early-stage conflicts. For serious conflicts, especially those involving financial disputes or potential membership removal, bringing in a neutral external mediator is worth the cost. The Community Associations Institute and the National Mediation Foundation both maintain mediator directories.',
      },
      {
        heading: 'Prevention',
        body: 'Most serious conflicts have precursors: small irritations that were never named, agreements that were unclear, expectations that were never stated. A regular process of direct communication, "clean talks," check-ins, or structured feedback sessions, prevents accumulation. Communities with strong prevention cultures rarely need formal conflict resolution.',
      },
    ],
    related: [
      { label: 'Nonviolent communication', href: '/the-onramp/soft-skills/nonviolent-communication' },
      { label: 'Consensus facilitation', href: '/the-onramp/soft-skills/consensus-facilitation' },
      { label: 'Emotional intelligence', href: '/the-onramp/soft-skills/emotional-intelligence' },
    ],
  },
  {
    slug: 'meeting-management',
    title: 'Meeting management',
    overview:
      'Bad meetings are expensive. They consume time, drain energy, and erode trust when the same topics come up repeatedly without resolution. Good meeting management is a learnable craft: clear agendas, timeboxing, explicit decision-type labeling, and reliable documentation of decisions and action items.',
    sections: [
      {
        heading: 'Agenda structure',
        body: 'Every agenda item should be labeled by type: informational (no discussion needed), discussion (input wanted, no decision required), or decision (outcome expected). This labeling prevents discussion items from masquerading as decisions and prevents decisions from being made without proper discussion. Estimate time for each item. Share the agenda at least 24 hours in advance.',
      },
      {
        heading: 'Timeboxing',
        body: 'Timeboxing means assigning a fixed time to each agenda item and enforcing it. When time runs out on a discussion, the group decides: extend (by how much?), defer to a later meeting, or make a decision now with the information available. The discipline feels artificial at first and becomes natural quickly. It also forces prioritization: if you have ten 30-minute items and a 90-minute meeting, something gets cut before the meeting, not during it.',
      },
      {
        heading: 'Documentation',
        body: 'Every meeting needs a note-taker who captures: decisions made (verbatim if possible), action items (who will do what by when), and items deferred (to what meeting). This documentation should be distributed within 24 hours. A shared document system that the whole community can access is worth setting up early.',
      },
    ],
    related: [
      { label: 'Consensus facilitation', href: '/the-onramp/soft-skills/consensus-facilitation' },
      { label: 'Emotional intelligence', href: '/the-onramp/soft-skills/emotional-intelligence' },
      { label: 'Governance (phase 3)', href: '/the-onramp/skills/phase-3/governance' },
    ],
  },
  {
    slug: 'emotional-intelligence',
    title: 'Emotional intelligence',
    overview:
      'Community life puts people in close proximity under real stress. The emotional intelligence skills that matter most are not exotic: offering support without overstepping, asking for help without shame, knowing when to push and when to hold, and building a culture where checking in and celebrating are both normal.',
    sections: [
      {
        heading: 'Offering and receiving support',
        body: 'Most people default to either giving unsolicited advice or saying nothing. There\'s a useful middle: asking what kind of support someone wants before providing it. "Do you want to vent, or are you looking for suggestions?" This simple question prevents most instances of support being received as criticism. Similarly, normalizing asking for help, modeling it visibly as a leader, changes the culture around it.',
      },
      {
        heading: 'Community culture norms',
        body: 'The norms you explicitly establish early tend to persist. Communities that build in regular check-ins (even a 2-minute personal weather report at the start of meetings), practical mutual aid (work parties, childcare swaps), and genuine celebration of milestones tend to maintain cohesion through hard periods better than those that treat all interactions as business.',
      },
      {
        heading: 'Difficult emotions in community',
        body: 'Grief, anxiety, anger, and envy are all present in community life. Communities that pathologize strong emotions, treating them as disruptions, push them underground where they cause more damage. Communities that can hold strong emotions without collapsing into drama or shutting down are more resilient. This capacity is built slowly, through practice and by watching how leaders respond to emotional expression.',
      },
    ],
    related: [
      { label: 'Nonviolent communication', href: '/the-onramp/soft-skills/nonviolent-communication' },
      { label: 'Conflict resolution', href: '/the-onramp/soft-skills/conflict-resolution' },
      { label: 'Community: building trust', href: '/the-onramp/community/building-trust' },
    ],
  },
];

export function getSoftSkillPage(slug: string): SoftSkillPage | undefined {
  return softSkillPages.find((p) => p.slug === slug);
}
