export type CottageEconomyPage = {
  phase: 'phase-1' | 'phase-2' | 'phase-3';
  topic: string;
  title: string;
  overview: string;
  sections: { heading: string; body: string }[];
  related: { label: string; href: string }[];
};

export const cottageEconomyPages: CottageEconomyPage[] = [
  // Phase 1: Individual income
  {
    phase: 'phase-1',
    topic: 'validation',
    title: 'Validating what you make',
    overview:
      'There is a meaningful difference between someone accepting a gift and someone paying money for what you make. The first tells you something about your relationship; the second tells you something about your work. Validation, real, market-level validation, means a stranger who owes you nothing decided your thing was worth their money. That signal is worth pursuing before you invest heavily in production.',
    sections: [
      {
        heading: 'What validation actually means',
        body: 'A compliment is not validation. A neighbor saying "I love your jam" is warm and encouraging, but it does not tell you whether they would pay four dollars for a jar of it. Genuine validation requires a real transaction: money changes hands, the buyer has other options, and they choose yours anyway. The gap between "people like this" and "people buy this" is where many cottage producers discover their true market.',
      },
      {
        heading: 'Low-cost places to test',
        body: 'Farmers markets are the oldest and most reliable testing ground. A single table at a weekend market costs little and puts you in front of people who are actively looking for what you might make. Etsy and similar platforms let you list items with minimal overhead and see whether strangers find them worth purchasing. Local Facebook buy-nothing groups and neighborhood apps reveal whether there is latent demand in your immediate community. Each of these is a test, not a commitment.',
      },
      {
        heading: 'What you are looking for',
        body: 'You are looking for repeat customers, people who come back. A single sale could be politeness or impulse. A customer who returns and brings a friend is telling you something real. You are also watching for price sensitivity: do people hesitate, negotiate, or buy without asking questions? That behavior tells you more than what they say. Test demand before investing in equipment, packaging, or larger production runs.',
      },
      {
        heading: 'When to move forward',
        body: 'You have enough validation to invest in production when you are regularly selling out, when customers ask when you will have more, and when you have turned away sales you could not fill. Those are not abstract signals, they are the market asking you to grow. Until you see that pattern, treat everything as a test.',
      },
    ],
    related: [
      { label: 'Pricing for sustainability', href: '/the-onramp/cottage-economy/phase-1/pricing' },
      { label: 'Sales channels', href: '/the-onramp/cottage-economy/phase-1/channels' },
      { label: 'Reinvesting in your craft', href: '/the-onramp/cottage-economy/phase-1/reinvestment' },
    ],
  },
  {
    phase: 'phase-1',
    topic: 'pricing',
    title: 'Pricing for sustainability',
    overview:
      'The most common failure in cottage production is underpricing. It usually comes from a reluctance to charge fully for labor, a feeling that "I was going to make this anyway" or "I enjoy doing it, so it seems wrong to charge much." That instinct is understandable but financially corrosive. Pricing that does not cover materials, labor, and overhead is not a business; it is a hobby with extra steps.',
    sections: [
      {
        heading: 'A working framework',
        body: 'Start with materials: the cost of everything that goes into what you make. Add overhead: packaging, market fees, tools that wear out, fuel to get there. Add labor: your actual time, valued honestly. The common starting point is to price materials at cost, then multiply by two or three to cover overhead and margin, then add labor at a rate that feels like fair compensation for skilled work, not minimum wage, because what you make is not unskilled. Then check that price against the market. If you cannot sell at that price, the question is whether the market will come up, your costs will come down, or your product needs to change.',
      },
      {
        heading: 'The underpricing trap',
        body: 'Handmade goods are consistently underpriced relative to what they cost to produce because makers compare themselves to mass-produced alternatives. A jar of industrially produced jam is not a fair comparison to a jar made by hand from local fruit with care and attention. They are different products. Customers who understand this will pay the difference; customers who do not are not your market. Chasing the wrong customer with lower prices does not build a sustainable trade.',
      },
      {
        heading: 'Honest compensation',
        body: 'If your pricing does not allow you to be compensated fairly for your time, you will eventually stop. That is the clearest test of a price: can you sustain it? Can you do this for ten years at this price and still be glad you did? A sustainable cottage trade is one that compensates the maker fairly enough to keep making. Anything less is extraction, of your own labor, your own time, your own craft.',
      },
      {
        heading: 'Raising prices',
        body: 'If you have been underpricing and need to raise prices, do it cleanly and explain the reasoning to your regular customers if the increase is significant. Most customers who genuinely value what you make will stay. The customers you lose were probably not sustainable relationships anyway, they were buying your subsidy, not your craft.',
      },
    ],
    related: [
      { label: 'Validating what you make', href: '/the-onramp/cottage-economy/phase-1/validation' },
      { label: 'Legal basics', href: '/the-onramp/cottage-economy/phase-1/legal' },
      { label: 'Reinvesting in your craft', href: '/the-onramp/cottage-economy/phase-1/reinvestment' },
    ],
  },
  {
    phase: 'phase-1',
    topic: 'legal',
    title: 'Legal basics for cottage producers',
    overview:
      'Most cottage producers do not need a lawyer to start. They need to understand a handful of basic legal and regulatory categories: business structure, cottage food laws (if they make food), sales tax, zoning, and when a business license is required. Getting these right from the beginning avoids problems later and establishes the trade as a real, durable thing rather than an informal side activity.',
    sections: [
      {
        heading: 'Business structure: sole proprietor vs. LLC',
        body: 'A sole proprietorship is the default, if you sell something and do not register otherwise, you are operating as a sole proprietor. It is the simplest structure: no registration required in most states, income reported on your personal tax return. The downside is personal liability, if something goes wrong, your personal assets are at risk. A single-member LLC separates business and personal liability, costs $50–200 to form in most states, and adds a small amount of administrative work. For most cottage producers starting out, a sole proprietorship is fine. When income grows to where you depend on it, consider an LLC.',
      },
      {
        heading: 'Cottage food laws',
        body: 'If you make food, cottage food laws govern what you can make, where you can sell it, and how much you can earn before additional licensing is required. Many states, including Florida, which has particularly permissive laws, allow home bakers, jam and preserve makers, and other shelf-stable food producers to sell direct to consumers without a commercial kitchen. The specific rules vary significantly by state: what products are allowed, whether you can sell online or only in person, and annual revenue caps. Check your state\'s department of agriculture website for current rules before selling food made at home.',
      },
      {
        heading: 'Sales tax',
        body: 'Whether you need to collect and remit sales tax depends on your state and what you sell. Food is often exempt from sales tax in many states, but handmade crafts typically are not. If you are selling at a farmers market or craft fair in your state, find out the rules before your first sale. Most states make this information available through their department of revenue website. Collecting sales tax correctly from the start is much easier than reconstructing it later.',
      },
      {
        heading: 'Zoning and business licenses',
        body: 'Home-based businesses are subject to local zoning rules. Most residential zones permit low-impact home businesses, no customer traffic, no signage, no employees on site. If you are hosting workshops or having customers come to your home, check your local zoning ordinance. A business license is often required when you are doing business under any name other than your own legal name (a "doing business as" or DBA). Check your county clerk\'s office for local requirements.',
      },
    ],
    related: [
      { label: 'Pricing for sustainability', href: '/the-onramp/cottage-economy/phase-1/pricing' },
      { label: 'Cooperative structures', href: '/the-onramp/cottage-economy/phase-2/cooperative-structures' },
      { label: 'Governance models', href: '/the-onramp/community/governance-models' },
    ],
  },
  {
    phase: 'phase-1',
    topic: 'channels',
    title: 'Sales channels',
    overview:
      'Where you sell matters as much as what you sell. The right channel depends on what you make, who your buyers are, and how much infrastructure you want to maintain. The general principle is to start closest to your customer, direct sales to neighbors and community members before online platforms before wholesale. Each step away from direct relationship adds margin pressure and reduces your connection to the people who use what you make.',
    sections: [
      {
        heading: 'Farmers markets',
        body: 'Farmers markets are ideal for testing and building a customer base. You get direct feedback, repeat customer relationships, and exposure to buyers who specifically want locally made goods. The tradeoff is time, setup, the market itself, and breakdown, and table fees, which typically run $20–80 per market. Most successful cottage producers start here. The discipline of preparing for a fixed weekly or monthly deadline also forces production consistency.',
      },
      {
        heading: 'Online platforms',
        body: 'Etsy is the dominant platform for handmade goods and reaches a large audience of buyers who specifically seek out craft. The tradeoff is fees (listing, transaction, and payment processing), competition from a global marketplace, and the challenge of conveying what makes your work distinct through photographs alone. Instagram and similar platforms work well as discovery tools, people find you there, then purchase directly. Direct-to-neighbor sales through local Facebook groups and neighborhood apps are often the easiest starting point: low friction, no fees, immediate community connection.',
      },
      {
        heading: 'Local co-ops and retail',
        body: 'Local food co-ops, independent retail shops, and farm stands are a natural next step once you have consistent production. Wholesale to retail typically means selling at 50–60% of your retail price, so your pricing must support that margin. Start with stores you already know and shop at, relationships matter more than cold outreach. Consignment is common for crafts: the store takes a percentage (typically 30–40%) of each sale, and you only get paid for what sells.',
      },
      {
        heading: 'Starting closest to your customer',
        body: 'The closest you can get to your customer, the better the feedback, the stronger the relationship, and the more of the margin you keep. A jar of jam sold at your front door for six dollars earns you six dollars. The same jar on Etsy earns you roughly four after fees, before shipping. That math scales. Start direct. Expand outward only when you have more supply than your direct channels can absorb.',
      },
    ],
    related: [
      { label: 'Validating what you make', href: '/the-onramp/cottage-economy/phase-1/validation' },
      { label: 'CSA and subscriptions', href: '/the-onramp/cottage-economy/phase-2/subscription' },
      { label: 'Shared brand', href: '/the-onramp/cottage-economy/phase-2/brand' },
    ],
  },
  {
    phase: 'phase-1',
    topic: 'reinvestment',
    title: 'Reinvesting in your craft',
    overview:
      'The first income a cottage trade generates should not simply be spent, it should be directed back into the craft in ways that increase either its quality, its efficiency, or its range. Treating your trade as a separate financial entity, even at small scale, creates the discipline that allows it to grow into something durable. The opposite, absorbing cottage income into household expenses as fast as it arrives, leaves you perpetually starting from the same place.',
    sections: [
      {
        heading: 'Keeping business money separate',
        body: 'Open a separate bank account for your cottage trade, even if it is just a second personal checking account. Every sale goes in; every business expense comes out of it. This discipline, which costs nothing and takes twenty minutes, does several useful things: it gives you a clear picture of whether the trade is profitable, it makes accounting straightforward, and it creates psychological separation between your craft and your household budget. Both benefit from the separation.',
      },
      {
        heading: 'What to reinvest in',
        body: 'The best reinvestments are those that reduce friction in production or improve the quality of the output. A better tool that saves you an hour a week pays for itself quickly. Buying materials in bulk at lower cost per unit increases your margin without changing your prices. Taking a course or workshop to improve a specific skill raises the quality of what you make and, over time, what you can charge. The question to ask of any reinvestment: does this make the work better, faster, or less expensive to produce?',
      },
      {
        heading: 'The discipline of a separate financial entity',
        body: 'Even at very small scale, fifty dollars a month at a farmers market, treating the trade as a real financial entity builds habits that matter later. Keep simple records. Know your margins. Reinvest before you spend. When the trade grows, these habits make the growth manageable. When it does not grow, the records tell you why and give you information to act on.',
      },
      {
        heading: 'When not to reinvest',
        body: 'Reinvestment should follow validation, not precede it. Buying a commercial dehydrator before you know whether people will buy your dried herbs is speculation, not investment. The sequence is: test demand, validate at small scale, then reinvest the proceeds of that validation into increased capacity. Skipping validation and going straight to equipment acquisition is the most common way cottage production stays a hobby.',
      },
    ],
    related: [
      { label: 'Validating what you make', href: '/the-onramp/cottage-economy/phase-1/validation' },
      { label: 'Pricing for sustainability', href: '/the-onramp/cottage-economy/phase-1/pricing' },
      { label: 'Collective production', href: '/the-onramp/cottage-economy/phase-2/collective-production' },
    ],
  },
  // Phase 2: Group income
  {
    phase: 'phase-2',
    topic: 'collective-production',
    title: 'Collective production',
    overview:
      'When more than one person makes the same thing, or when several people each contribute a component to a larger product, questions that did not exist before suddenly need answers: who decides what gets made, how much, at what quality standard, and what happens when someone cannot contribute? Collective production is not simply more people doing what one person was doing. It is a different kind of work that requires coordination, communication, and explicit agreements.',
    sections: [
      {
        heading: 'Two models of collective production',
        body: 'The first model is parallel production: everyone makes the same complete thing, and output is pooled for sale. This works well when the skill is widely shared and the product is uniform. The risk is inconsistent quality, customers who buy a group product expect consistency, and variation between members\' work can undermine the whole. The second model is component specialization: each person focuses on one part of a larger product. This is more efficient but requires tighter coordination and creates dependencies, if one person cannot deliver their component, the whole product is delayed.',
      },
      {
        heading: 'Dividing labor fairly',
        body: 'Labor division in collective production must account for skill difference, time contribution, and the specific tasks that do not show up in the end product, bookkeeping, market attendance, quality control, coordination. These support functions are real work and should be compensated or credited as such. Groups that acknowledge only the production labor and ignore support work create resentment quickly. Build a simple accounting of all the work that goes into a sale and make sure it is distributed in a way everyone can sustain.',
      },
      {
        heading: 'Shared equipment and space',
        body: 'One of the primary advantages of collective production is sharing expensive equipment. A commercial dehydrator, a quality printing setup, a large fermentation vessel, these become accessible when cost is shared. Agreements about equipment use, maintenance responsibility, and what happens when something breaks need to be written down before the equipment is acquired. The conversation is easier before there is something to argue about.',
      },
      {
        heading: 'Managing group decisions',
        body: 'Production decisions, what to make, how much, when to introduce something new, when to discontinue something that is not selling, need a decision-making process. Who decides? How? What happens when members disagree? A simple written agreement about how production decisions are made saves significant conflict later. It does not need to be complicated: unanimous agreement, majority vote, or a designated production coordinator are all valid choices. What matters is that everyone knows the rules before a disagreement forces the question.',
      },
    ],
    related: [
      { label: 'Cooperative structures', href: '/the-onramp/cottage-economy/phase-2/cooperative-structures' },
      { label: 'Shared brand', href: '/the-onramp/cottage-economy/phase-2/brand' },
      { label: 'Reinvesting in your craft', href: '/the-onramp/cottage-economy/phase-1/reinvestment' },
    ],
  },
  {
    phase: 'phase-2',
    topic: 'cooperative-structures',
    title: 'Cooperative structures',
    overview:
      'When a group of people is making and selling things together, the informal arrangement that worked at the start eventually needs a legal structure. Not because the law requires it immediately, but because a legal structure forces clarity about ownership, decision-making, profit distribution, and what happens when someone leaves. The right structure depends on what the group is doing, how it wants to make decisions, and what it wants to protect.',
    sections: [
      {
        heading: 'Worker cooperatives',
        body: 'A worker cooperative is a business owned and democratically controlled by the people who work in it. Each member has one vote regardless of their capital contribution. Profits are distributed based on labor contribution rather than ownership share. Worker co-ops are well-suited to groups that are making and selling things together and want the ownership and governance to reflect that work. They require more legal and administrative work to form than an LLC but provide a governance structure with democratic roots. The US Federation of Worker Cooperatives has model documents and technical assistance. The Democracy at Work Institute (institute.coop) has practical guides for forming worker cooperatives and a directory of technical assistance providers by region. The 7 Cooperative Principles, open membership, democratic control, member economic participation, autonomy, education, cooperation among cooperatives, and community concern, are the agreed international standard and a useful checklist when drafting your founding documents.',
      },
      {
        heading: 'LLC with operating agreement',
        body: 'A multi-member LLC is more flexible than a cooperative but has no built-in democratic governance, it is whatever the operating agreement says it is. For a small group that trusts each other and wants simplicity, an LLC with a carefully written operating agreement can accomplish most of what a co-op would. The operating agreement should specify: how decisions are made, how profits are distributed, what happens when a member wants to leave, and how new members are admitted. A boilerplate operating agreement does none of this adequately. Invest in a lawyer to draft or review it.',
      },
      {
        heading: 'Informal arrangements and their limits',
        body: 'Many groups start informally, one person handles the money, everyone trusts each other, nothing is written down. This works until it does not: until there is a disagreement about money, until someone leaves and wants their share, until a customer dispute requires knowing who is legally responsible. The informal arrangement that worked when everyone was getting along becomes the source of the problem when something goes wrong. Get the structure in place before you need it.',
      },
      {
        heading: 'Which fits which situation',
        body: 'A group that is primarily doing joint purchasing, buying supplies in bulk together, does not need a formal legal structure right away. A group that is jointly selling under a shared name, pooling revenue, and making collective decisions about production does. The test is whether the group has shared financial exposure: if one member\'s actions could create liability for others, you need a structure that defines and limits that exposure.',
      },
    ],
    related: [
      { label: 'Collective production', href: '/the-onramp/cottage-economy/phase-2/collective-production' },
      { label: 'Legal basics', href: '/the-onramp/cottage-economy/phase-1/legal' },
      { label: 'Governance models', href: '/the-onramp/community/governance-models' },
    ],
  },
  {
    phase: 'phase-2',
    topic: 'brand',
    title: 'Shared brand',
    overview:
      'A shared brand is the visible expression of what a group makes and why it makes it. It is not a logo or a color palette, those are brand elements. A brand is the set of expectations a customer develops over time: this is what they make, this is how they make it, this is what I can count on. A group\'s values become visible in its brand when the work is consistent, the presentation is coherent, and the story behind the work is honestly told.',
    sections: [
      {
        heading: 'Quality standards come first',
        body: 'Before you develop any visual identity, establish quality standards. What does a product have to be to go out under the shared name? Who decides? What happens when something does not meet the standard? These are harder conversations than picking colors, but they are what a brand is actually built on. The Shakers\' furniture reputation came from consistency, every piece met the same standard of craft, not from marketing. Customers learned to trust the name because the standard was real and reliably applied.',
      },
      {
        heading: 'Consistent presentation',
        body: 'Presentation, packaging, labeling, how products are displayed at market, communicates quality before a customer picks anything up. Consistent, careful presentation signals that the maker cares about the whole experience, not just the production. This does not mean expensive. It means deliberate: same label format, same materials, same care every time. Inconsistency in presentation suggests inconsistency in production, even when that is not true.',
      },
      {
        heading: 'The shared story',
        body: 'Customers who buy from small producers often want to know something about the people and the place behind what they are buying. A shared story, who the group is, where the materials come from, why this particular thing is made the way it is, is a genuine asset. It should be true and it should be told in the same way everyone in the group tells it. Inconsistent stories from different members of the same group undermine trust. A simple, honest, consistent narrative about what you make and why is more valuable than elaborate marketing.',
      },
      {
        heading: 'Authenticity as durable advantage',
        body: 'A craft community\'s brand is ultimately durable when it reflects something real: real values, real skills, real relationships between makers and materials. That authenticity is difficult to replicate. A large producer can copy a product but cannot copy a community of people who have been making something together for years, whose values show up in how it is made, and who can speak to the work from direct personal experience. That is a genuine competitive position.',
      },
    ],
    related: [
      { label: 'Collective production', href: '/the-onramp/cottage-economy/phase-2/collective-production' },
      { label: 'Signature product or craft', href: '/the-onramp/cottage-economy/phase-3/signature' },
      { label: 'Community brand', href: '/the-onramp/cottage-economy/phase-3/identity' },
    ],
  },
  {
    phase: 'phase-2',
    topic: 'subscription',
    title: 'CSA and subscriptions',
    overview:
      'The community-supported agriculture model, customers pay in advance for a regular share of whatever is produced, is one of the most useful frameworks in cottage and community economics. It is not only for vegetables. The underlying logic applies to any recurring product relationship: the producer gets predictable income and can plan production; the customer gets a regular supply of something they trust and a connection to the people who make it.',
    sections: [
      {
        heading: 'The CSA model as a template',
        body: 'In a traditional CSA, members pay at the beginning of the season for a weekly or biweekly share of the farm\'s output. The producer knows in advance how much demand exists and can plan accordingly. The customer accepts some variability, they get what is ready, not a fixed menu, in exchange for a direct relationship with the producer and, often, lower prices than retail. This model translates directly to preserves, baked goods, craft items, ferments, and many other cottage products. The key elements are: recurring delivery, advance payment, and a direct producer-consumer relationship.',
      },
      {
        heading: 'Pre-sales that fund production',
        body: 'One of the practical advantages of a subscription model is that pre-sale revenue can fund production inputs, seeds, materials, packaging, before the production cycle begins. This solves a cash-flow problem that many cottage producers face: needing to spend money on materials before they have income from sales. A small CSA or subscription list can fund the next production cycle without requiring the producer to carry the cost. This is the original mutual benefit of the CSA arrangement: the customer shares some of the production risk in exchange for a closer relationship and predictable access.',
      },
      {
        heading: 'Managing subscriber expectations',
        body: 'A subscription creates obligations. Subscribers have paid in advance and expect delivery. The key to a sustainable subscription relationship is clear communication: what will be in each delivery (or what the range of possibilities is), how you will communicate changes, and what happens if production falls short. Communicating proactively when something goes wrong, a crop failure, a production delay, a quality issue, is far better than silence. Subscribers who feel respected and informed are far more loyal than those who feel surprised.',
      },
      {
        heading: 'The discipline of consistent delivery',
        body: 'A subscription forces production discipline in a way that ad hoc sales do not. You cannot deliver on subscription if you are not producing consistently. That constraint is a feature. Groups that commit to a subscription model often find that the obligation creates better production habits, more predictable workloads, and clearer planning cycles. The discipline of having people counting on you is, for many producers, exactly the structure they needed.',
      },
    ],
    related: [
      { label: 'Sales channels', href: '/the-onramp/cottage-economy/phase-1/channels' },
      { label: 'Collective production', href: '/the-onramp/cottage-economy/phase-2/collective-production' },
      { label: 'Signature product or craft', href: '/the-onramp/cottage-economy/phase-3/signature' },
    ],
  },
  // Phase 3: Community economic identity
  {
    phase: 'phase-3',
    topic: 'signature',
    title: 'Signature product or craft',
    overview:
      'A signature product or craft is what a community becomes known for, the thing that, when people encounter it elsewhere, they think of you. It emerges from the intersection of member skills, what the land and region make possible, and what the world recognizes and values. Shaker furniture, Amish construction, the Mondragon cooperatives, Berea College crafts, in each case, the signature emerged from genuine skill and real values, not from marketing strategy.',
    sections: [
      {
        heading: 'How signatures emerge',
        body: 'Communities rarely choose their signature deliberately. It usually emerges from what members are exceptionally good at, what the local environment enables, and what outside buyers keep coming back for. The Shakers did not decide to be famous for furniture, they decided to make everything with the highest craft they could bring to it, and furniture happened to be one of the things the world valued most. Mondragon did not set out to become the largest worker cooperative federation in the world; it started with a vocational school and a small manufacturing cooperative. Signatures emerge from doing real things exceptionally well over time.',
      },
      {
        heading: 'The interplay of skill, land, and market',
        body: 'What a community can be known for is constrained by what its members are actually skilled at. A community of experienced carpenters can develop a signature in furniture or construction; a community with deep agricultural knowledge can develop one in food production or seed saving. The land adds further constraints and possibilities: climate, soil, water access, and landscape all shape what is possible and what is excellent. The market adds a third layer: what does the world recognize and value? The best signature sits at the intersection of all three.',
      },
      {
        heading: 'Reference models',
        body: 'Berea College in Kentucky has produced crafts, weaving, ceramics, woodwork, wrought iron, for over a century as both student education and community economic identity. The college is known for the crafts; the crafts are known for the college. Each reinforces the other. The Amish building trade offers a different model: a skill practiced at community scale, with quality standards maintained through apprenticeship and reputation, generating substantial external income while remaining fully integrated with community values. Neither of these happened overnight. Both took generations. Cooperation Jackson in Mississippi is a more recent example: a network of worker cooperatives and community land trusts explicitly tied to the economic self-determination of a Black working-class community in Jackson. Their model links production, land ownership, and political power in ways that directly parallel the village-scale community economy described here.',
      },
      {
        heading: 'Starting before you know what it will be',
        body: 'You cannot decide in advance what your community\'s signature will be. You can only pay attention to what emerges, what members do exceptionally well, what customers seek out, what the land and region make uniquely possible, and invest in it when you see it. The strategic work is not choosing a signature but recognizing one when it appears and directing resources toward deepening it.',
      },
    ],
    related: [
      { label: 'Community brand', href: '/the-onramp/cottage-economy/phase-3/identity' },
      { label: 'Apprenticeship as product', href: '/the-onramp/cottage-economy/phase-3/apprenticeship' },
      { label: 'Specialize vs. diversify', href: '/the-onramp/cottage-economy/phase-3/strategy' },
    ],
  },
  {
    phase: 'phase-3',
    topic: 'identity',
    title: 'Community brand',
    overview:
      'A community\'s brand is the accumulated reputation of everything it makes and how it makes it. Unlike a corporate brand, which is managed and controlled, a community brand is earned through consistent practice and honest expression of values over time. The risk at community scale is commoditization, the pressure to make more, faster, at lower cost, in ways that erode the craft. The protection against that risk is clarity about what the community is not willing to do.',
    sections: [
      {
        heading: 'How values become visible in what you make',
        body: 'The Shakers believed that making something well was itself a form of worship. That belief showed up in every joint, every surface, every proportion. A buyer in the nineteenth century did not need to know Shaker theology to recognize Shaker furniture, the values were visible in the work. This is what a genuine community brand is: values made tangible. It cannot be faked because it is the direct expression of how people actually work and what they actually care about.',
      },
      {
        heading: 'The difference between a commodity and a craft',
        body: 'A commodity is interchangeable, one unit is the same as any other, and the only meaningful differentiation is price. A craft is not interchangeable, it carries the mark of the maker, the specificity of the materials, the character of the community. The economic implication is significant: commodities race to the bottom on price, while craft can hold its price because there is no substitute. A community that understands this distinction protects its economic position by maintaining the conditions that make craft possible: skill, time, care, and honesty about what goes into the work.',
      },
      {
        heading: 'Authenticity as durable competitive advantage',
        body: 'Authenticity, the quality of being genuinely what you say you are, is the only competitive advantage that is truly difficult to replicate. A large producer can copy a product, match a price, and exceed a distribution reach. It cannot replicate a community of people who have been doing something together for twenty years, whose lives are organized around it, and who can look a customer in the eye and explain every choice they made in what they handed them. That is durable. Invest in it.',
      },
      {
        heading: 'The risk of commoditization',
        body: 'The pressure to commoditize comes from growth. As a community\'s products become more widely known, buyers want more, and the temptation is to increase volume by lowering standards, larger batches, less careful sourcing, shortcuts in finishing. Each concession is small; the cumulative effect is the destruction of what made the product worth buying. Set explicit quality standards and treat them as the thing that must not be compromised. When volume exceeds what quality standards can support, the answer is to stay small, not lower the standard. E.F. Schumacher\'s *Small Is Beautiful* (1973) remains the clearest articulation of why human-scale economics produces better outcomes than growth-maximizing ones. It belongs on every community economics reading list.',
      },
    ],
    related: [
      { label: 'Signature product or craft', href: '/the-onramp/cottage-economy/phase-3/signature' },
      { label: 'Shared brand', href: '/the-onramp/cottage-economy/phase-2/brand' },
      { label: 'Apprenticeship as product', href: '/the-onramp/cottage-economy/phase-3/apprenticeship' },
    ],
  },
  {
    phase: 'phase-3',
    topic: 'apprenticeship',
    title: 'Apprenticeship as product',
    overview:
      'Teaching what you do is one of the highest-margin activities a skilled community can offer, and one of the most consistent with the values that produced the skill in the first place. Workshops, residencies, and formal apprenticeships bring income, extend the community\'s reputation, and do the work of transmission, passing craft knowledge to the next generation, that markets alone will not accomplish.',
    sections: [
      {
        heading: 'Why teaching is high-margin',
        body: 'A one-day workshop in a skill that took years to develop can generate as much income as months of production, while consuming a fraction of the materials cost. The skill itself is the product. A week-long residency in natural building, fermentation, or textile craft can generate substantial income per participant while costing the community primarily time and instruction. The knowledge does not diminish when it is shared, unlike physical products, it can be given to twenty people as easily as one, and the community remains the holder of the deep practice.',
      },
      {
        heading: 'Workshops and residencies',
        body: 'A half-day or full-day workshop is the easiest format to start: a defined skill, a defined number of participants, a defined cost. Price it to cover materials, instruction time, and a contribution to community overhead. Residencies are longer, days to weeks, and typically include lodging, meals, and more intensive instruction. They suit people who want to go deep rather than sample. Both formats create a direct relationship between the community and people who are genuinely interested in what it does, some of whom will become ongoing customers, supporters, or eventually members.',
      },
      {
        heading: 'Formal apprenticeship',
        body: 'A formal apprenticeship, a multi-month or multi-year relationship in which a skilled community member trains someone in the full practice, is the deepest form of teaching and the one most consistent with traditional craft economics. It is also how craft communities have historically reproduced themselves. An apprentice who completes a real apprenticeship carries the community\'s standards into their own future work, which extends the reputation of the community whether or not they remain a member.',
      },
      {
        heading: 'Apprenticeship as recruitment and community-building',
        body: 'Beyond income and skill transmission, apprenticeships serve as extended introductions to the community. Someone who spends months learning alongside community members has experienced the community from the inside, its rhythms, values, and relationships. This is a far more reliable basis for membership than a visit or an interview. Communities that use apprenticeship as a path to membership tend to have lower membership turnover, because people arrive knowing what they are joining.',
      },
    ],
    related: [
      { label: 'Signature product or craft', href: '/the-onramp/cottage-economy/phase-3/signature' },
      { label: 'Reinvestment at community scale', href: '/the-onramp/cottage-economy/phase-3/reinvestment' },
      { label: 'Finding your people', href: '/the-onramp/community/finding-your-people' },
    ],
  },
  {
    phase: 'phase-3',
    topic: 'strategy',
    title: 'Specialize vs. diversify',
    overview:
      'The strategic question of whether to go deep on one thing or broad across many is one every productive community eventually faces. There is no universal answer. The right choice depends on community size, the depth of skills present, risk tolerance, and what the community\'s economic goals actually are. Arguments for each are genuine, and the right answer may shift over time.',
    sections: [
      {
        heading: 'The case for specialization',
        body: 'Depth of practice produces excellence, and excellence produces reputation. A community known for one thing done extraordinarily well occupies a distinct position in the minds of customers and potential members. Specialization also concentrates learning and investment: every lesson, tool, and relationship reinforces the central skill. The Shakers\' furniture reputation was built on doing one category of things, furniture and functional objects, at the highest level they could achieve. That depth was possible because the community did not diffuse its attention across too many pursuits.',
      },
      {
        heading: 'The case for diversification',
        body: 'A community that depends on a single product or trade for its external income is vulnerable to market shifts, seasonal variation, and anything that disrupts that specific product. Diversification across several crafts or products creates resilience: a bad year for one does not imperil the whole. It also accommodates the range of skills that real communities contain, not everyone will be suited to the same craft, and a community that has room for multiple forms of excellence retains more of its members\' contributions.',
      },
      {
        heading: 'How community size and risk tolerance inform the decision',
        body: 'Smaller communities, fewer than twenty adult members, probably cannot sustain deep specialization in more than one or two crafts without spreading too thin. Larger communities have more capacity to go deep in multiple areas simultaneously. Risk tolerance matters too: a community whose external income is secondary to its agricultural self-sufficiency can afford more economic concentration, because food security provides a floor. A community that depends heavily on external income for cash expenses has more reason to diversify that income.',
      },
      {
        heading: 'The decision as ongoing practice',
        body: 'The specialization versus diversification question is not decided once. It is revisited as the community\'s skills, size, and circumstances change. A community that starts diversified may find one craft emerging as clearly superior and shift resources toward it. One that starts specialized may find a complementary craft that fits naturally with the existing skill base. Treat the question as part of annual planning rather than a founding decision that must hold forever.',
      },
    ],
    related: [
      { label: 'Signature product or craft', href: '/the-onramp/cottage-economy/phase-3/signature' },
      { label: 'Reinvestment at community scale', href: '/the-onramp/cottage-economy/phase-3/reinvestment' },
      { label: 'Collective production', href: '/the-onramp/cottage-economy/phase-2/collective-production' },
    ],
  },
  {
    phase: 'phase-3',
    topic: 'reinvestment',
    title: 'Reinvestment at community scale',
    overview:
      'When a community generates reliable external income, the question of how to use it becomes one of the central governance questions. The answer should always be rooted in the same question individual producers ask: what reinvestment strengthens the capacity to do the work well over time? At community scale, that means land, buildings, equipment, health infrastructure, and education, the physical and social conditions that make everything else possible.',
    sections: [
      {
        heading: 'What community-scale reinvestment funds',
        body: 'The most important reinvestments at community scale are those that reduce long-term vulnerability: owning land rather than renting it, building infrastructure that reduces dependence on purchased inputs, investing in tools and equipment that increase productive capacity. Secondary reinvestments include education and skill development, health infrastructure (see the health track), and the social infrastructure, gathering spaces, shared kitchens, workshops, that makes community life work. Money invested in these things is money that reduces future costs and increases future resilience.',
      },
      {
        heading: 'Keeping the economy in service of the community',
        body: 'The risk at community scale is the same as at individual scale, only larger: the economy begins to drive the community rather than serve it. Production demands increase, quality standards slip, members\' time is consumed by work rather than life, and the original values that motivated the community become subordinate to income requirements. The protection is explicit agreement about what the economy is for: how much external income is enough, how that income is used, and what limits on growth the community is willing to accept to preserve the quality of its own life.',
      },
      {
        heading: 'The Mondragon model',
        body: 'The Mondragon cooperative federation in the Basque Country began in 1956 with a vocational school and one small manufacturing cooperative. Reinvestment of early profits funded a cooperative bank, which funded additional cooperatives, which funded education and research institutions, which trained the next generation of cooperative managers. Each reinvestment strengthened the conditions for the next. By the time Mondragon became internationally known, it had taken decades of patient, directed reinvestment to build the ecosystem. The principle is not unique to their scale: reinvestment that builds capacity is the engine of any durable community economy.',
      },
      {
        heading: 'Governance of reinvestment decisions',
        body: 'Who decides how external income is used? The answer must be explicit, written, and known to all members. Common approaches include: a fixed percentage of income automatically directed to a community development fund; reinvestment decisions made by the full membership in annual planning; a finance committee with defined authority and reporting obligations. The specific model matters less than the clarity. Members need to trust that income is being used in accordance with shared values and that they have meaningful input into decisions that affect the community.',
      },
    ],
    related: [
      { label: 'Specialize vs. diversify', href: '/the-onramp/cottage-economy/phase-3/strategy' },
      { label: 'Cooperative structures', href: '/the-onramp/cottage-economy/phase-2/cooperative-structures' },
      { label: 'Governance models', href: '/the-onramp/community/governance-models' },
    ],
  },
];

export function getCottageEconomyPage(
  phase: string,
  topic: string
): CottageEconomyPage | undefined {
  return cottageEconomyPages.find((p) => p.phase === phase && p.topic === topic);
}
