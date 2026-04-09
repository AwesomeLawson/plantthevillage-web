export type CommunityPage = {
  slug: string;
  title: string;
  overview: string;
  sections: { heading: string; body: string }[];
  related: { label: string; href: string }[];
};

export const communityPages: CommunityPage[] = [
  {
    slug: 'finding-your-people',
    title: 'Finding your people',
    overview:
      'The first move is the hardest: starting to say out loud what you\'re thinking about. Not a pitch, just genuine sharing in contexts where the people around you are likely to have thought about some of the same things. Permaculture courses, community garden groups, maker spaces, homesteading forums, and Transition Town groups are all good places to start. You\'re looking for 3–5 families who share enough values to take a few small steps together.',
    sections: [
      {
        heading: 'Where to look',
        body: 'Permaculture design courses (PDCs) are the single best place to meet people who are seriously thinking about this, everyone in the room has paid to be there and has some level of genuine interest. Community gardens are second best: lower barrier to entry, but you can observe how people actually work and communicate over time. Homesteading forums (especially regional subreddits and Facebook groups) let you test ideas and find geographic clusters of interest before meeting in person. The Ecovillage Network directory (gen.ecovillage.org) and the Transition Network (transitionnetwork.org) list active groups geographically and are good starting points for finding communities to visit and people in your region already doing this work.',
      },
      {
        heading: 'What you\'re looking for',
        body: 'Not agreement on everything, that\'s actually a warning sign. You want people who disagree thoughtfully, communicate directly, follow through on small commitments, and show up consistently. Shared values matter more than shared aesthetics or shared vision of the finished product. Three families who trust each other completely will go further than eight families who agree on everything in year one.',
      },
      {
        heading: 'Visiting established communities',
        body: 'Before forming your own group, visit 2–3 established intentional communities. Most welcome visitors and some have formal visitor programs. The experience of seeing what works (and what strains) in a real community is irreplaceable. Ask about governance failures, membership turnover, and financial stress, the honest communities will answer directly.',
      },
    ],
    related: [
      { label: 'Building trust', href: '/the-onramp/community/building-trust' },
      { label: 'Alignment conversations', href: '/the-onramp/community/alignment-conversations' },
      { label: 'Soft skills: NVC', href: '/the-onramp/soft-skills/nonviolent-communication' },
      { label: 'Ecovillage Network directory', href: 'https://gen.ecovillage.org' },
      { label: 'Transition Network', href: 'https://transitionnetwork.org' },
    ],
  },
  {
    slug: 'building-trust',
    title: 'Building trust',
    overview:
      'Trust is not declared, it\'s built through shared experience. The fastest path is starting small: a buying cooperative, a shared tool library, a potluck series, or a group camping trip. Each shared experience reveals something real about how people communicate, follow through, and handle small conflicts. You\'re essentially interviewing each other for a long-term commitment, but without the artificiality of a formal process.',
    sections: [
      {
        heading: 'Small shared projects',
        body: 'A buying cooperative (bulk purchasing of food or supplies) requires regular communication, shared money, and coordination. It\'s low-stakes enough to start easily and high-interaction enough to reveal patterns. A shared tool library requires agreements about maintenance, borrowing, and what happens when something breaks. These small systems are governance practice.',
      },
      {
        heading: 'Social infrastructure',
        body: 'Regular shared meals are underrated. Monthly potlucks with a consistent group build familiarity that\'s hard to replicate any other way. Group camping trips or work parties at someone\'s property reveal how people handle discomfort, fatigue, and unexpected problems. These are the conditions of community life, you want to see how people show up in them before committing.',
      },
      {
        heading: 'Pacing',
        body: 'Most successful communities spent 2–3 years building trust before making any financial commitments or land decisions. This timeline feels slow from the inside but dramatically increases long-term success rates. Diana Leafe Christian\'s research found that communities that rushed the trust-building phase dissolved at much higher rates.',
      },
    ],
    related: [
      { label: 'Finding your people', href: '/the-onramp/community/finding-your-people' },
      { label: 'Alignment conversations', href: '/the-onramp/community/alignment-conversations' },
      { label: 'Soft skills: emotional intelligence', href: '/the-onramp/soft-skills/emotional-intelligence' },
    ],
  },
  {
    slug: 'alignment-conversations',
    title: 'Alignment conversations',
    overview:
      'Before anyone searches for land or makes financial commitments, you need explicit conversations about values, economics, governance, labor, children, and boundaries. These topics are uncomfortable to raise because they risk revealing incompatibility. Raise them anyway. The discomfort of a hard conversation at year one is nothing compared to the cost of discovering fundamental misalignment after you\'ve bought land together.',
    sections: [
      {
        heading: 'The core topics',
        body: 'Values and lifestyle: What does the finished community look like? How close do you want to live? How much privacy? How much shared work? Economics: Are members contributing equally? What happens when someone can\'t? What\'s the legal structure? Governance: How are decisions made? Who has authority over what? What happens when someone doesn\'t comply with group agreements? Labor: Is work tracked? Is it required? What\'s expected of members?',
      },
      {
        heading: 'Children and boundaries',
        body: 'Communities that don\'t explicitly discuss children and shared responsibility for them often fracture when families with children feel unsupported and those without feel overrun. Similarly, explicit boundary agreements, physical privacy, noise, guests, visitors, prevent resentment from building silently. None of these topics are awkward to raise if you frame them as planning rather than complaint.',
      },
      {
        heading: 'How to facilitate these conversations',
        body: 'Use a structured format: everyone answers the same question in turn, without crosstalk, before the group discusses. This prevents the loudest voices from setting the frame. Record the answers. Return to them later. Watch for significant divergence between what people say and what they do in the small shared projects described in the building trust section.',
      },
    ],
    related: [
      { label: 'Building trust', href: '/the-onramp/community/building-trust' },
      { label: 'The forming group', href: '/the-onramp/community/the-forming-group' },
      { label: 'Governance (phase 3)', href: '/the-onramp/skills/phase-3/governance' },
    ],
  },
  {
    slug: 'the-forming-group',
    title: 'The forming group',
    overview:
      'A core forming group of 5–10 families is the right size for the initial phase: large enough to distribute labor and financial burden, small enough to maintain direct relationships and genuine consensus. Site selection, legal structure, financial planning, and initial infrastructure all happen at this scale before gradual growth to 20–50 families.',
    sections: [
      {
        heading: 'Site selection',
        body: 'Site selection should follow from your community\'s values and practical requirements, not the other way around. Before searching, define: target region, minimum acreage, water access requirements, climate considerations, proximity to town, and price range. Visiting sites together is also a trust-building exercise: you learn how people make decisions under real conditions.',
      },
      {
        heading: 'Legal structure',
        body: 'Community land trusts (CLTs) permanently separate land and housing ownership, ensuring affordability even as membership changes. Cooperatives allow democratic ownership with defined shares. LLCs offer flexibility but fewer built-in protections. Get legal advice specific to your state before choosing. The legal structure shapes everything that follows, governance, membership, exit, and inheritance.',
      },
      {
        heading: 'Managed growth',
        body: 'Growth from the founding group to 20–50 families should be gradual and include a trial period for new members. Define the trial period explicitly: duration, expectations, evaluation process, and what happens if membership is denied or withdrawn. Communities that grow too fast without these structures often fracture when the character of the group shifts faster than existing members can adapt.',
      },
    ],
    related: [
      { label: 'Alignment conversations', href: '/the-onramp/community/alignment-conversations' },
      { label: 'Governance models', href: '/the-onramp/community/governance-models' },
      { label: 'Governance skills (phase 3)', href: '/the-onramp/skills/phase-3/governance' },
    ],
  },
  {
    slug: 'governance-models',
    title: 'Governance models & legal structures',
    overview:
      'Three legal structures are most commonly used by intentional communities: community land trusts (CLTs), housing cooperatives, and LLCs. Each has different implications for ownership, governance, affordability, and exit. Three decision-making models are most common: Quaker-style consensus, formal consensus, and sociocracy. These are not mutually exclusive, many communities blend elements.',
    sections: [
      {
        heading: 'Legal structures compared',
        body: 'CLTs permanently remove land from the speculative market. The land is owned by the trust and governed by a tripartite board (residents, community members, public representatives). Residents own their homes but agree to resale restrictions that maintain affordability. This is the most protective structure for long-term community stability. Cooperatives are democratic member-owned entities, each member holds a share and elects a board. LLCs offer maximum flexibility but require explicit governance agreements because they have none built in.',
      },
      {
        heading: 'Decision-making models',
        body: 'The Quaker model relies on seeking unity rather than voting. A clerk facilitates. The group seeks a "sense of the meeting." Anyone can "stand aside" (allow a decision they disagree with) or "block" (prevent a decision they believe violates fundamental principles). Formal consensus is similar but more structured, with explicit roles and procedures. Sociocracy divides the organization into semi-autonomous circles linked by double-linking. Decisions within a circle are made by consent (no paramount objections) rather than consensus.',
      },
      {
        heading: 'Written agreements',
        body: 'Whatever model you choose, your agreements must be written, specific, and include amendment procedures. Vague agreements are not agreements, they\'re deferred conflicts. Written agreements for a community typically include: member responsibilities, financial obligations, decision-making process, conflict resolution procedure, membership application and exit process, and land use guidelines.',
      },
    ],
    related: [
      { label: 'The forming group', href: '/the-onramp/community/the-forming-group' },
      { label: 'Soft skills: consensus facilitation', href: '/the-onramp/soft-skills/consensus-facilitation' },
      { label: 'Governance skills (phase 3)', href: '/the-onramp/skills/phase-3/governance' },
    ],
  },
  {
    slug: 'health-and-care',
    title: 'Health and care in the community',
    overview:
      'Recruiting a licensed healthcare practitioner, a nurse, nurse practitioner, physician assistant, EMT, or physician, as a founding member of your forming group is one of the highest-value decisions your group can make. It is on par with finding someone with construction skills or land management experience. This is a community formation goal, not a skills acquisition goal.',
    sections: [
      {
        heading: 'Why this is a formation priority, not a skill',
        body: 'No amount of herbalism study, wilderness first aid certification, or home pharmacy preparation substitutes for a licensed practitioner when someone has a broken bone, a medication interaction, a complicated birth, or a cardiac event. The Onramp\'s health skills pages cover what any household member can legally and responsibly learn. What they cannot cover is clinical judgment, the accumulated experience and legal standing that licensed practitioners hold. Finding one and inviting them in early is a strategic decision.',
      },
      {
        heading: 'What to offer and how to ask',
        body: 'Consider what the community can offer a practitioner in exchange: land, housing, reduced financial pressure, a meaningful way to practice outside the constraints of a conventional clinical environment. A licensed practitioner practicing within their license as a community member is simply a skilled person in your village, no legal complexity. Make healthcare background an explicit criterion in your forming group conversations, just as you would ask about construction experience or agricultural knowledge.',
      },
      {
        heading: 'Building redundancy across the group',
        body: 'Multiple certifications across multiple members creates resilience for common situations. Aim for several people with Wilderness First Responder certification, several with current CPR/AED, at least one person trained in mental health first aid, and someone who takes responsibility for community health records. This isn\'t about substituting for professional care, it\'s about being prepared for the gap between when something happens and when professional care arrives.',
      },
    ],
    related: [
      { label: 'Finding your people', href: '/the-onramp/community/finding-your-people' },
      { label: 'First aid and CPR', href: '/the-onramp/health/phase-1/first-aid' },
      { label: 'Wilderness medicine', href: '/the-onramp/health/phase-2/wilderness-medicine' },
      { label: 'Knowing when to refer out', href: '/the-onramp/health/phase-1/referral' },
    ],
  },
];

export function getCommunityPage(slug: string): CommunityPage | undefined {
  return communityPages.find((p) => p.slug === slug);
}
