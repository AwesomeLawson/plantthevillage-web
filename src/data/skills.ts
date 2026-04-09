export type SkillPage = {
  phase: 'phase-1' | 'phase-2' | 'phase-3';
  domain: string;
  title: string;
  tags: string[];
  overview: string;
  videos: {
    title: string;
    channel: string;
    duration: string;
    description: string;
    uncertain?: boolean;
  }[];
  project: {
    title: string;
    body: string;
    cost: string;
    time: string;
    hasCalculator?: boolean;
  };
  nextPhase?: { text: string; href: string };
  books: { title: string; author: string; annotation: string }[];
  related: { label: string; href: string }[];
};

export const skillPages: SkillPage[] = [
  // ── Phase 1 ────────────────────────────────────────────────────────────────
  {
    phase: 'phase-1',
    domain: 'food',
    title: 'Growing & preserving',
    tags: ['No land required', 'Beginner-friendly'],
    overview:
      'Most people assume food growing requires acreage. It doesn\'t. A balcony, a windowsill, or a single 4×8 raised bed is enough to learn the fundamentals: soil health, watering cadence, plant cycles, and the satisfaction of eating something you grew. Start here, even if you only have containers. The skills transfer directly when you have more space.',
    videos: [
      {
        title: 'Container gardening for beginners',
        channel: 'Epic Tomatoes',
        duration: '~14 min',
        description:
          'Covers soil mix, container sizing, watering, and which crops work best in small spaces. A practical starting point before buying anything.',
        uncertain: true,
      },
      {
        title: 'Building a 4×8 raised bed from scratch',
        channel: 'Gardener Scott',
        duration: '~18 min',
        description:
          'Material selection, construction, soil filling, and first planting. Clear and methodical. Good for understanding bed geometry before scaling up.',
        uncertain: true,
      },
      {
        title: 'Hot composting in 18 days',
        channel: 'Roots and Refuge Farm',
        duration: '~20 min',
        description:
          'The Berkeley method explained practically. Carbon-nitrogen ratios, moisture, turning schedule. Makes composting feel achievable in any backyard.',
        uncertain: true,
      },
    ],
    project: {
      title: 'One raised bed, one season',
      body: 'Build or buy a 4×8 raised bed, fill it with good soil, and grow a full season of kitchen vegetables. Track what you plant, what fails, and what you actually eat. The point is not yield, it\'s building intuition about soil, water, and plant behavior.',
      cost: '$50–150 for lumber and soil',
      time: 'One weekend to build; one season to run',
    },
    nextPhase: {
      text: 'Once you have a season of beds behind you, the natural next step is bio-intensive market garden techniques, seed saving, and perennial food systems.',
      href: '/the-onramp/skills/phase-2/food',
    },
    books: [
      {
        title: 'Gaia\'s Garden',
        author: 'Toby Hemenway',
        annotation:
          'The best introduction to home-scale permaculture design. Practical, warm, and full of immediately applicable ideas. Start here before any other permaculture book.',
      },
      {
        title: 'Four-Season Harvest',
        author: 'Eliot Coleman',
        annotation:
          'Coleman grows salad crops through Maine winters. This book teaches season extension thinking that applies anywhere, not just cold climates.',
      },
      {
        title: 'Ball Complete Book of Home Preserving',
        author: 'Judi Kingry & Lauren Devine',
        annotation:
          'The canonical reference for water-bath canning. Tested recipes, clear safety instructions, and enough variety to keep you busy for years.',
      },
      {
        title: 'Braiding Sweetgrass',
        author: 'Robin Wall Kimmerer',
        annotation: 'Indigenous plant knowledge and reciprocal relationship with the land. Changes how you see your garden and what growing food actually means.',
      },
    ],
    related: [
      { label: 'Water for gardens (phase 1)', href: '/the-onramp/skills/phase-1/water' },
      { label: 'Composting & waste (phase 1)', href: '/the-onramp/skills/phase-1/waste' },
      { label: 'Expanding production (phase 2)', href: '/the-onramp/skills/phase-2/food' },
      { label: 'Food systems design (phase 3)', href: '/the-onramp/skills/phase-3/food' },
    ],
  },

  {
    phase: 'phase-1',
    domain: 'water',
    title: 'Rainwater harvesting',
    tags: ['No land required'],
    overview:
      'Most households in the US ignore thousands of gallons of free, relatively clean water that falls on their roof every year. Collecting it is simple, inexpensive, and legal in most states, and it\'s one of the fastest ways to understand your household\'s water dependency before you need to.',
    videos: [
      {
        title: 'How rainwater harvesting works',
        channel: 'Happen Films',
        duration: '~12 min',
        description:
          'A real household system walkthrough, roof, gutters, first-flush diverter, tank, and garden use.',
      },
      {
        title: 'DIY rain barrel, beginner install',
        channel: 'This Old House',
        duration: '~8 min',
        description:
          'Step-by-step single barrel setup on a downspout. Shows exact fittings and cuts.',
      },
      {
        title: 'Sizing a rainwater system',
        channel: 'Brad Lancaster',
        duration: '~18 min',
        description:
          'Catchment math, storage sizing, and matching collection to use. Essential before buying a tank.',
        uncertain: true,
      },
    ],
    project: {
      title: 'Single rain barrel',
      body: 'Before building anything, calculate your roof\'s actual potential. Then install one barrel on your most accessible downspout and use it for garden irrigation all season.\n\n55-gallon food-grade barrel (check Craigslist or Facebook Marketplace, often free or $10 from a car wash), a downspout diverter kit (~$15 at any hardware store), 3/4" spigot, overflow hose, and about 2 hours. The diverter is the only specialty part, everything else is standard plumbing fittings. Check your county\'s regulations first; Florida has no restrictions, but a few states still require a permit.',
      cost: '$30–80',
      time: 'Saturday afternoon, basic tools',
      hasCalculator: true,
    },
    nextPhase: {
      text: 'Once you\'ve run a barrel for a season and understand how quickly it fills (and empties), the natural next step is a 275-gallon IBC tote system with a first-flush diverter and basic filtration.',
      href: '/the-onramp/skills/phase-2/water',
    },
    books: [
      {
        title: 'Rainwater Harvesting for Drylands and Beyond, Vol. 1',
        author: 'Brad Lancaster',
        annotation:
          'The canonical reference. Vol. 1 covers principles and design; Vol. 2 covers earthworks. Start here even if you\'re not in an arid climate.',
      },
      {
        title: 'Water Storage',
        author: 'Art Ludwig',
        annotation:
          'Shorter and more practical than Lancaster. Focused on tanks, cisterns, and storage options. Good companion when ready to scale up.',
      },
    ],
    related: [
      { label: 'Water literacy (phase 1)', href: '/the-onramp/skills/phase-1/water' },
      { label: 'Biosand filter construction (phase 2)', href: '/the-onramp/skills/phase-2/water' },
      { label: 'Greywater basics (phase 2)', href: '/the-onramp/skills/phase-2/water' },
      { label: 'Water infrastructure (phase 3)', href: '/the-onramp/skills/phase-3/water' },
    ],
  },

  {
    phase: 'phase-1',
    domain: 'energy',
    title: 'Energy awareness & reduction',
    tags: ['No land required', 'Renter-friendly'],
    overview:
      'Before adding solar panels or switching fuels, understand how your household actually uses energy. A home energy audit costs nothing and typically reveals low-effort changes that cut bills by 15–30%. Most people skip this step and go straight to expensive hardware. Don\'t.',
    videos: [
      {
        title: 'DIY home energy audit',
        channel: 'This Old House',
        duration: '~15 min',
        description:
          'Walk through of a real home audit, air sealing, insulation, appliance loads, and heating efficiency. Methodical and replicable.',
        uncertain: true,
      },
      {
        title: 'Passive cooling without AC',
        channel: 'Kirsten Dirksen',
        duration: '~20 min',
        description:
          'Cross-ventilation, thermal mass, window shading, and earth cooling techniques from homes around the world. Builds intuition for passive comfort strategies.',
        uncertain: true,
      },
      {
        title: 'Kill-A-Watt meter walkthrough',
        channel: 'Technology Connections',
        duration: '~12 min',
        description:
          'How to measure the actual power draw of every appliance in your home. Clarifies which devices are worth replacing and which don\'t matter.',
        uncertain: true,
      },
    ],
    project: {
      title: 'Home energy audit',
      body: 'Spend one weekend doing a full home energy audit. Measure the wattage of every significant appliance (a Kill-A-Watt meter costs ~$25). Check window seals, door sweeps, attic insulation, and air handler condition. Document everything. Then make a prioritized list of changes ranked by cost-per-unit-of-reduction.',
      cost: '$25 for Kill-A-Watt meter',
      time: 'One weekend',
    },
    nextPhase: {
      text: 'Once you\'ve reduced consumption through behavior and efficiency, the next phase covers hands-on generation: small solar installs, solar water heating, and rocket stoves.',
      href: '/the-onramp/skills/phase-2/energy',
    },
    books: [
      {
        title: 'The Citizen-Powered Energy Handbook',
        author: 'Greg Pahl',
        annotation:
          'Covers the full landscape of community-scale renewable energy. Useful for understanding where household systems fit in the larger picture.',
      },
      {
        title: 'Solar Electricity Handbook',
        author: 'Michael Boxwell',
        annotation:
          'Updated annually. Clear explanation of PV systems, sizing, and installation. Good reference to read before buying anything solar.',
      },
    ],
    related: [
      { label: 'Passive solar design (phase 2)', href: '/the-onramp/skills/phase-2/energy' },
      { label: 'Solar & generation (phase 2)', href: '/the-onramp/skills/phase-2/energy' },
      { label: 'Community energy systems (phase 3)', href: '/the-onramp/skills/phase-3/energy' },
    ],
  },

  {
    phase: 'phase-1',
    domain: 'waste',
    title: 'Waste reduction & awareness',
    tags: ['No land required', 'Renter-friendly'],
    overview:
      'A two-week waste audit is one of the most clarifying exercises you can do. Most people dramatically underestimate how much they throw away, and where it actually goes. Start by seeing clearly. Then reduce. The goal isn\'t zero waste as an identity, it\'s understanding your material flows well enough to design them intentionally.',
    videos: [
      {
        title: 'How to do a home waste audit',
        channel: 'Sustainably Vegan',
        duration: '~10 min',
        description:
          'Practical walkthrough of tracking and categorizing household waste for two weeks. Simple logging method that actually reveals patterns.',
        uncertain: true,
      },
      {
        title: 'Worm composting basics',
        channel: 'Epic Gardening',
        duration: '~12 min',
        description:
          'Setting up a worm bin, feeding it, managing moisture and balance. Works in an apartment or garage. Turns food scraps into excellent compost.',
        uncertain: true,
      },
      {
        title: 'Basic clothing repair',
        channel: 'Made to Last',
        duration: '~15 min',
        description:
          'Sewing on buttons, patching fabric, darning socks. Demonstrates that repair is faster and easier than most people expect.',
        uncertain: true,
      },
    ],
    project: {
      title: 'Two-week waste audit',
      body: 'For two full weeks, collect and categorize everything you would normally throw away. Keep separate bags for: food scraps, packaging, recyclables, electronics/batteries, and actual landfill waste. Weigh and log each category at the end of each week. Then build a simple reduction plan targeting your largest categories first.',
      cost: '$0',
      time: 'Two weeks of tracking, one hour to review',
    },
    nextPhase: {
      text: 'After reducing your waste footprint at home, the next stage looks at repair skills, bulk purchasing systems, and composting at scale.',
      href: '/the-onramp/skills/phase-2/food',
    },
    books: [
      {
        title: 'The Humanure Handbook',
        author: 'Joseph Jenkins',
        annotation:
          'Radical but well-researched guide to composting human waste safely. Even if you never build a composting toilet, it fundamentally reframes your understanding of waste and nutrients.',
      },
    ],
    related: [
      { label: 'Composting & food (phase 1)', href: '/the-onramp/skills/phase-1/food' },
      { label: 'Rainwater & water (phase 1)', href: '/the-onramp/skills/phase-1/water' },
      { label: 'Construction basics (phase 1)', href: '/the-onramp/skills/phase-1/construction' },
      { label: 'iFixit repair guides (free, online)', href: 'https://www.ifixit.com' },
    ],
  },

  {
    phase: 'phase-1',
    domain: 'construction',
    title: 'Basic making skills',
    tags: ['Hands-on'],
    overview:
      'You don\'t need to build a house to learn construction fundamentals. A raised garden bed, a simple shelf, or a compost bin teaches you the essentials: measuring, cutting, fastening, and reading materials. Start with a small project that you actually need, using only hand tools. The confidence from finishing something real transfers to every subsequent project.',
    videos: [
      {
        title: 'Essential hand tools for beginners',
        channel: 'Paul Sellers',
        duration: '~20 min',
        description:
          'A working woodworker\'s take on which tools matter most at the start. Emphasizes skill over equipment, a useful counter to the "buy everything first" tendency.',
        uncertain: true,
      },
      {
        title: 'Building a raised garden bed',
        channel: 'This Old House',
        duration: '~15 min',
        description:
          'Simple lumber bed construction from layout to assembly. Good first hand-tool project that produces something immediately useful.',
        uncertain: true,
      },
      {
        title: 'Introduction to cob building',
        channel: 'The Year of Mud',
        duration: '~25 min',
        description:
          'What cob is, why it works, and what a first workshop looks like. Useful orientation before reading the books or attending a hands-on workshop.',
        uncertain: true,
      },
    ],
    project: {
      title: 'Build something you actually need',
      body: 'Pick one small project: a raised garden bed, a compost bin, or a simple shelf. Use only hand tools, no power tools. The constraint is intentional. Measure twice, cut once. Understand the material you\'re working with before you cut it. Document what you learned and what you would do differently.',
      cost: '$20–80 depending on project',
      time: 'One weekend',
    },
    nextPhase: {
      text: 'After basic making skills, phase 2 construction covers natural building practice, timber framing, and foundation work, building real structures.',
      href: '/the-onramp/skills/phase-2/construction',
    },
    books: [
      {
        title: 'The Barefoot Architect',
        author: 'Johan van Lengen',
        annotation:
          'A comprehensive guide to low-tech, climate-appropriate building techniques from around the world. Broad and inspiring, builds intuition for what\'s possible with simple materials.',
      },
      {
        title: 'The Hand-Sculpted House',
        author: 'Ianto Evans, Michael Smith & Linda Smiley',
        annotation:
          'The definitive cob building guide. Even if you never build with cob, this book changes how you think about materials, labor, and shelter.',
      },
    ],
    related: [
      { label: 'Natural building (phase 2)', href: '/the-onramp/skills/phase-2/construction' },
      { label: 'Full-scale building (phase 3)', href: '/the-onramp/skills/phase-3/construction' },
      { label: 'Food: raised beds (phase 1)', href: '/the-onramp/skills/phase-1/food' },
    ],
  },

  // ── Phase 2 ────────────────────────────────────────────────────────────────
  {
    phase: 'phase-2',
    domain: 'food',
    title: 'Expanding production',
    tags: ['Intermediate', 'Land helpful'],
    overview:
      'Phase 2 food skills shift from learning to producing. Bio-intensive growing techniques, seed saving, and small-scale poultry keeping can turn a modest plot into a meaningful food source. The goal this phase is not self-sufficiency, it\'s building the practical knowledge base and physical infrastructure that phase 3 community-scale systems depend on.',
    videos: [
      {
        title: 'Bio-intensive growing explained',
        channel: 'GROW BIOINTENSIVE',
        duration: '~30 min',
        description:
          'Double-digging, close spacing, and composting as a unified system. John Jeavons\' method in practice. Dense and information-rich.',
        uncertain: true,
      },
      {
        title: 'Seed saving fundamentals',
        channel: 'Seed Savers Exchange',
        duration: '~20 min',
        description:
          'Open-pollinated vs hybrid, isolation distances, harvesting, drying, and storage. The conceptual foundation before tackling specific crops.',
        uncertain: true,
      },
      {
        title: 'Backyard chicken basics',
        channel: 'Becky\'s Homestead',
        duration: '~18 min',
        description:
          'Housing, feed, flock dynamics, egg production cycles, and integration with garden systems. Practical and unsentimental.',
        uncertain: true,
      },
    ],
    project: {
      title: 'Market garden bed system',
      body: 'Lay out and plant 4–8 bio-intensive beds using succession planting and intercropping. Track yields by bed. Save seed from at least two crops. If your situation allows, start a small flock of 3–4 laying hens alongside the garden.',
      cost: '$100–400 depending on scale',
      time: 'One full growing season',
    },
    nextPhase: {
      text: 'Phase 3 food skills cover complete food system design for 20–50 families: caloric analysis, crop selection, animal integration, and preservation infrastructure.',
      href: '/the-onramp/skills/phase-3/food',
    },
    books: [
      {
        title: 'The Market Gardener',
        author: 'Jean-Martin Fortier',
        annotation:
          'How a small Canadian farm runs a profitable market garden on 1.5 acres. Dense with practical technique, bio-intensive beds, tools, and season extension.',
      },
      {
        title: 'Seed to Seed',
        author: 'Suzanne Ashworth',
        annotation:
          'The reference guide for seed saving. Covers isolation requirements, harvesting, cleaning, and storage for hundreds of vegetable crops.',
      },
      {
        title: 'The Art of Fermentation',
        author: 'Sandor Katz',
        annotation:
          'Encyclopedic and enthusiastic. Everything from sauerkraut to kvass to tempeh. Reads like a manifesto as much as a cookbook.',
      },
      {
        title: 'The Market Gardener\'s Toolkit',
        author: 'Jean-Martin Fortier',
        annotation: 'Practical companion to the original. Tool selection, bed layout, and no-dig methods for intensive small-scale production.',
      },
    ],
    related: [
      { label: 'Food basics (phase 1)', href: '/the-onramp/skills/phase-1/food' },
      { label: 'Water for production (phase 2)', href: '/the-onramp/skills/phase-2/water' },
      { label: 'Food systems design (phase 3)', href: '/the-onramp/skills/phase-3/food' },
      { label: 'Seed Savers Exchange (seedsavers.org)', href: 'https://www.seedsavers.org' },
    ],
  },

  {
    phase: 'phase-2',
    domain: 'water',
    title: 'Water system building',
    tags: ['Intermediate', 'Land helpful'],
    overview:
      'Phase 2 water moves from awareness to infrastructure. A 275-gallon IBC tote system with a first-flush diverter can supply meaningful garden irrigation. A biosand filter can make collected water drinkable. Greywater systems can dramatically reduce household water use. Each of these is buildable with basic plumbing skills and a weekend of work.',
    videos: [
      {
        title: 'IBC tote rainwater system build',
        channel: 'Wranglerstar',
        duration: '~25 min',
        description:
          'Full build of a 275-gallon IBC tote rainwater system with first-flush diverter, overflow, and distribution plumbing.',
        uncertain: true,
      },
      {
        title: 'Building a biosand filter',
        channel: 'CAWST',
        duration: '~30 min',
        description:
          'Official construction guide from the Centre for Affordable Water and Sanitation Technology. Concrete form, sand layers, flow rate testing.',
        uncertain: true,
      },
      {
        title: 'Laundry-to-landscape greywater',
        channel: 'Greywater Action',
        duration: '~20 min',
        description:
          'The simplest legal greywater system, direct from washing machine to mulched basins. No pumps, no treatment, minimal code issues.',
        uncertain: true,
      },
    ],
    project: {
      title: 'IBC tote system with first-flush diverter',
      body: 'Install a 275-gallon IBC tote as a primary rainwater storage tank. Add a first-flush diverter on the inlet downspout (this keeps the first, dirtiest water from entering the tank). Add a ball valve and spigot for distribution. Connect overflow to a mulched swale or dry well. Test pH and turbidity before use.',
      cost: '$100–250',
      time: 'One weekend',
      hasCalculator: true,
    },
    nextPhase: {
      text: 'Phase 3 water covers gravity-fed distribution systems, constructed wetlands, and community-scale water budgets.',
      href: '/the-onramp/skills/phase-3/water',
    },
    books: [
      {
        title: 'Rainwater Harvesting for Drylands and Beyond, Vol. 2',
        author: 'Brad Lancaster',
        annotation:
          'The earthworks volume: swales, berms, rock mulch, and soil-water relationships. Picks up where Vol. 1 ends.',
      },
      {
        title: 'Create an Oasis with Greywater',
        author: 'Art Ludwig',
        annotation:
          'The definitive guide to greywater systems. Covers legal context, system types, and plant integration.',
      },
    ],
    related: [
      { label: 'Rainwater basics (phase 1)', href: '/the-onramp/skills/phase-1/water' },
      { label: 'Water infrastructure (phase 3)', href: '/the-onramp/skills/phase-3/water' },
      { label: 'Natural building (phase 2)', href: '/the-onramp/skills/phase-2/construction' },
    ],
  },

  {
    phase: 'phase-2',
    domain: 'energy',
    title: 'Hands-on generation',
    tags: ['Intermediate', 'Hands-on'],
    overview:
      'Phase 2 energy moves from reducing consumption to producing some of your own. A small off-grid solar install, even just a 100W panel, charge controller, battery, and inverter, teaches more about electrical systems than any book. Rocket stoves and passive solar design complete the picture for heating and cooking.',
    videos: [
      {
        title: 'Off-grid solar for beginners',
        channel: 'DIY Solar Power with Will Prowse',
        duration: '~35 min',
        description:
          'System sizing, component selection, wiring, and safety for a small off-grid setup. Will Prowse is the clearest explainer in this space.',
      },
      {
        title: 'Building a rocket mass heater',
        channel: 'Ernie and Erica Wisner',
        duration: '~45 min',
        description:
          'The inventors of the modern rocket mass heater walk through a full build. Efficient wood combustion that can heat a home on scrap wood.',
        uncertain: true,
      },
      {
        title: 'Passive solar design principles',
        channel: 'Architecture 2030',
        duration: '~20 min',
        description:
          'Orientation, glazing ratios, thermal mass placement, and ventilation stack effect. The conceptual framework before designing anything.',
        uncertain: true,
      },
    ],
    project: {
      title: 'Small off-grid solar install',
      body: 'Build a small off-grid solar system: one or two 100W panels, a PWM or MPPT charge controller, a 100Ah lithium or AGM battery, and a 400W inverter. Power a lights circuit, a USB charging station, or a small refrigerator. Wire it correctly, fuse everything, and document the system diagram.',
      cost: '$300–600',
      time: 'One weekend',
    },
    nextPhase: {
      text: 'Phase 3 energy covers community-scale microgrid design, biogas digesters, and micro-hydro evaluation.',
      href: '/the-onramp/skills/phase-3/energy',
    },
    books: [
      {
        title: 'Solar Electricity Handbook',
        author: 'Michael Boxwell',
        annotation:
          'Updated annually. Clear on system sizing, component selection, and installation. The best single-volume reference for PV.',
      },
      {
        title: 'The Rocket Mass Heater Builder\'s Guide',
        author: 'Erica and Ernie Wisner',
        annotation:
          'Full construction guide from the people who refined the design. Covers combustion physics, thermal mass options, and exhaust routing.',
      },
    ],
    related: [
      { label: 'Energy basics (phase 1)', href: '/the-onramp/skills/phase-1/energy' },
      { label: 'Energy system design (phase 3)', href: '/the-onramp/skills/phase-3/energy' },
      { label: 'Natural building (phase 2)', href: '/the-onramp/skills/phase-2/construction' },
    ],
  },

  {
    phase: 'phase-2',
    domain: 'construction',
    title: 'Building real structures',
    tags: ['Intermediate', 'Hands-on'],
    overview:
      'Phase 2 construction moves from small making projects to real structures. A natural building workshop, even a weekend of mixing cob, fundamentally changes how you relate to building materials. Timber framing, earthen plasters, and rubble trench foundations are all learnable with the right guidance and willingness to get dirty.',
    videos: [
      {
        title: 'Cob building, mixing and building',
        channel: 'Endeavour Centre',
        duration: '~30 min',
        description:
          'Clay, sand, and straw proportions, mixing by foot, and building up walls. Covers consistency testing and layering logic.',
        uncertain: true,
      },
      {
        title: 'Timber framing, mortise and tenon joints',
        channel: 'Timber Framers Guild',
        duration: '~25 min',
        description:
          'Layout, cutting, and fitting a mortise and tenon joint by hand. The foundational joint of timber construction.',
        uncertain: true,
      },
      {
        title: 'Rubble trench foundation',
        channel: 'The Year of Mud',
        duration: '~20 min',
        description:
          'Alternative to concrete foundations, drainage, rubble trench digging, and grade beam forming. Appropriate for natural buildings.',
        uncertain: true,
      },
    ],
    project: {
      title: 'Attend a natural building workshop',
      body: 'The best first step is attending a hands-on cob, adobe, or rammed earth workshop, typically a weekend or week-long format. These are held regularly throughout North America and Europe. After attending one, attempt a small cob structure on your own property: a garden bench, a small outdoor oven, or a wall section.',
      cost: '$200–800 for a workshop, materials included',
      time: 'One weekend workshop + follow-up project',
    },
    nextPhase: {
      text: 'Phase 3 construction covers leading the design and build of a complete natural home, earthship, cob, or timber frame, including community building programs.',
      href: '/the-onramp/skills/phase-3/construction',
    },
    books: [
      {
        title: 'Building with Cob',
        author: 'Adam Weismann & Katy Bryce',
        annotation:
          'Clear, practical, and well-photographed. Better organized than The Hand-Sculpted House for someone new to natural building.',
      },
      {
        title: 'The Timber Framing Book',
        author: 'Stewart Elliott',
        annotation:
          'The classic reference for timber joinery and frame design. Technical but accessible with good illustrations.',
      },
      {
        title: 'The Appropriate Technology Library',
        author: 'Village Earth',
        annotation: 'A digitized collection of hundreds of practical how-to manuals for low-tech infrastructure, water, shelter, agriculture, energy. Available free at villageearth.org.',
      },
    ],
    related: [
      { label: 'Construction basics (phase 1)', href: '/the-onramp/skills/phase-1/construction' },
      { label: 'Full-scale building (phase 3)', href: '/the-onramp/skills/phase-3/construction' },
      { label: 'Energy: passive solar (phase 2)', href: '/the-onramp/skills/phase-2/energy' },
    ],
  },

  // ── Phase 3 ────────────────────────────────────────────────────────────────
  {
    phase: 'phase-3',
    domain: 'food',
    title: 'Food systems design',
    tags: ['Advanced', 'Community-scale'],
    overview:
      'Phase 3 food is about designing complete systems, not individual gardens. A food system for 20–50 families requires caloric analysis, crop selection, growing area calculations, season extension infrastructure, animal integration, and preservation capacity. This is where permaculture design certification (PDC) becomes directly useful, not as a philosophy but as a design methodology.',
    videos: [
      {
        title: 'Permaculture design for food systems',
        channel: 'Oregon State University Extension',
        duration: '~45 min',
        description:
          'Sector analysis, zone planning, and pattern language applied to food production. Academic but practical.',
        uncertain: true,
      },
      {
        title: 'Community food system planning',
        channel: 'Singing Frogs Farm',
        duration: '~35 min',
        description:
          'Paul Kaiser on no-till bio-intensive systems at farm scale. Data-driven approach to productivity per acre.',
        uncertain: true,
      },
      {
        title: 'Swales and water harvesting earthworks',
        channel: 'Geoff Lawton',
        duration: '~40 min',
        description:
          'On-contour swale design and implementation for landscape-scale water retention. Foundational for any serious permaculture site.',
        uncertain: true,
      },
    ],
    project: {
      title: 'Complete food system design for your forming community',
      body: 'Using topographic maps, soil tests, and caloric calculations, design a complete food system for your target community size. Identify: total growing area required, crop mix for caloric and nutritional balance, animal systems (poultry, possibly larger livestock), preservation infrastructure, and cold storage. Present the design to your forming group for critique.',
      cost: 'Variable, design phase is low-cost',
      time: 'Several months of planning',
    },
    books: [
      {
        title: 'The Resilient Farm and Homestead',
        author: 'Ben Falk',
        annotation:
          'Vermont homesteader with a permaculture design background. Brutally practical about what works in cold, wet climates. One of the most useful books in this entire curriculum.',
      },
      {
        title: 'The Market Gardener',
        author: 'Jean-Martin Fortier',
        annotation:
          'Returns here because the production data is directly applicable to community-scale food planning.',
      },
      {
        title: 'Farmers of Forty Centuries',
        author: 'F.H. King',
        annotation: 'A 1911 account of Asian agricultural systems that sustained dense populations for millennia through soil-building, composting, and intensive land use. A counterpoint to industrial agriculture assumptions.',
      },
    ],
    related: [
      { label: 'Expanding production (phase 2)', href: '/the-onramp/skills/phase-2/food' },
      { label: 'Community formation', href: '/the-onramp/community' },
      { label: 'Governance (phase 3)', href: '/the-onramp/skills/phase-3/governance' },
      { label: 'Agrivoltaics overview (NREL)', href: 'https://www.nrel.gov/solar/agrivoltaics.html' },
    ],
  },

  {
    phase: 'phase-3',
    domain: 'water',
    title: 'Water infrastructure',
    tags: ['Advanced', 'Community-scale'],
    overview:
      'Community-scale water infrastructure is engineering, not DIY. Phase 3 water covers gravity-fed distribution from cisterns, constructed wetland design and build, and water budgets for a community. These systems require more planning, more materials, and often professional consultation, but the underlying principles are extensions of what you learned in phases 1 and 2.',
    videos: [
      {
        title: 'Gravity-fed water distribution design',
        channel: 'Aprovecho Research Center',
        duration: '~30 min',
        description:
          'Cistern sizing, pipe sizing, pressure head calculations, and distribution manifold design. Essential before any community water system.',
        uncertain: true,
      },
      {
        title: 'Constructed wetland design and build',
        channel: 'Greywater Action',
        duration: '~35 min',
        description:
          'Free-water surface and subsurface flow wetlands for secondary treatment. Plant selection, substrate, and maintenance.',
        uncertain: true,
      },
      {
        title: 'Community water budget planning',
        channel: 'Permaculture Research Institute',
        duration: '~25 min',
        description:
          'Per-capita water use, catchment area calculations, and storage sizing for small communities. Applies the math from earlier phases at scale.',
        uncertain: true,
      },
    ],
    project: {
      title: 'Community water system design',
      body: 'Design a complete water system for your forming community: catchment, storage, filtration, distribution, and waste treatment. Calculate water budgets. Identify backup sources. Present to the group and get engineering review before implementation.',
      cost: 'Variable',
      time: 'Several months of planning + professional review',
      hasCalculator: true,
    },
    books: [
      {
        title: 'Rainwater Harvesting for Drylands and Beyond, Vol. 3',
        author: 'Brad Lancaster',
        annotation:
          'The community-scale volume. Covers large cisterns, community distribution systems, and municipal-scale applications.',
      },
      {
        title: 'The Humanure Handbook',
        author: 'Joseph Jenkins',
        annotation:
          'Returns here as directly relevant to community-scale waste and water treatment planning.',
      },
    ],
    related: [
      { label: 'Water system building (phase 2)', href: '/the-onramp/skills/phase-2/water' },
      { label: 'Food systems design (phase 3)', href: '/the-onramp/skills/phase-3/food' },
      { label: 'Community formation', href: '/the-onramp/community' },
    ],
  },

  {
    phase: 'phase-3',
    domain: 'energy',
    title: 'Energy system design',
    tags: ['Advanced', 'Community-scale'],
    overview:
      'Sizing a solar array and battery bank for a community microgrid is a serious engineering exercise. Phase 3 energy covers load analysis, system sizing, charge management, biogas digester design, and micro-hydro evaluation. The goal is energy resilience at community scale, not perfection, but enough generation and storage to maintain core functions during grid outages.',
    videos: [
      {
        title: 'Community microgrid design',
        channel: 'Rocky Mountain Institute',
        duration: '~40 min',
        description:
          'Load analysis, renewable mix, storage sizing, and islanding capability. Professional-level but accessible.',
        uncertain: true,
      },
      {
        title: 'Biogas digester design and build',
        channel: 'Practical Action',
        duration: '~30 min',
        description:
          'Fixed-dome and floating-drum digester designs for community scale. Feedstock, retention time, and gas output calculations.',
        uncertain: true,
      },
      {
        title: 'Micro-hydro feasibility assessment',
        channel: 'Appropedia',
        duration: '~20 min',
        description:
          'Head and flow measurement, power calculations, and site suitability for run-of-river micro-hydro.',
        uncertain: true,
      },
    ],
    project: {
      title: 'Community energy system design',
      body: 'Complete a full load analysis for your forming community. Size a solar-plus-storage microgrid to cover critical loads. Evaluate biogas and micro-hydro for your site. Present a phased implementation plan with cost estimates and maintenance protocols.',
      cost: 'Variable, design phase is low-cost',
      time: 'Several months',
    },
    books: [
      {
        title: 'The Citizen-Powered Energy Handbook',
        author: 'Greg Pahl',
        annotation: 'Returns here for its community-scale focus and case studies of real community energy projects.',
      },
    ],
    related: [
      { label: 'Hands-on generation (phase 2)', href: '/the-onramp/skills/phase-2/energy' },
      { label: 'Water infrastructure (phase 3)', href: '/the-onramp/skills/phase-3/water' },
      { label: 'Governance (phase 3)', href: '/the-onramp/skills/phase-3/governance' },
    ],
  },

  {
    phase: 'phase-3',
    domain: 'construction',
    title: 'Full-scale natural building',
    tags: ['Advanced', 'Community-scale'],
    overview:
      'Leading the design and construction of a complete natural building, an earthship, cob home, or timber-frame structure, is the culmination of the construction track. Phase 3 construction also covers building community: training others, running workshops, and establishing material sourcing pipelines that support ongoing construction on a growing site.',
    videos: [
      {
        title: 'Earthship build overview',
        channel: 'Earthship Biotecture',
        duration: '~45 min',
        description:
          'Michael Reynolds\' flagship design: tire walls, earthen interior, passive solar, integrated water and food systems. Full overview of the concept and construction sequence.',
        uncertain: true,
      },
      {
        title: 'Leading a community cob build',
        channel: 'Cob Research Institute',
        duration: '~30 min',
        description:
          'Organizing volunteers, managing quality control, maintaining schedule, and teaching while building. The social and logistical side of community construction.',
        uncertain: true,
      },
      {
        title: 'Timber frame assembly and raising',
        channel: 'Timber Framers Guild',
        duration: '~35 min',
        description:
          'Organizing a frame raising: sequence, equipment, crew roles, and safety. The ceremonial heart of timber frame construction.',
        uncertain: true,
      },
    ],
    project: {
      title: 'Design and lead a complete natural building',
      body: 'Design a complete natural building appropriate for your site and climate. Organize and lead the build, including training community members as you go. Document the process thoroughly, drawings, material quantities, labor hours, so the knowledge transfers to the next build.',
      cost: 'Variable, $20–80/sq ft for natural buildings',
      time: 'One to several years',
    },
    books: [
      {
        title: 'Earthship Vol. 1',
        author: 'Michael Reynolds',
        annotation:
          'The original earthship book. Dense with construction detail for tire walls, earthen plasters, and integrated systems.',
      },
      {
        title: 'The Hand-Sculpted House',
        author: 'Ianto Evans, Michael Smith & Linda Smiley',
        annotation: 'Returns here as the definitive cob construction reference for a complete building.',
      },
    ],
    related: [
      { label: 'Building real structures (phase 2)', href: '/the-onramp/skills/phase-2/construction' },
      { label: 'Energy system design (phase 3)', href: '/the-onramp/skills/phase-3/energy' },
      { label: 'Governance (phase 3)', href: '/the-onramp/skills/phase-3/governance' },
    ],
  },

  {
    phase: 'phase-3',
    domain: 'governance',
    title: 'Governance & community management',
    tags: ['Advanced', 'Community-scale'],
    overview:
      'The hard part of intentional community is not building or growing, it\'s making decisions together over a long time. Governance failures are the most common cause of community dissolution. Phase 3 governance covers the tools for doing this well: consensus-based decision-making, sociocracy, formal legal structures (CLT, cooperative, LLC), and the written agreements that prevent later conflicts.',
    videos: [
      {
        title: 'Introduction to sociocracy',
        channel: 'Sociocracy For All',
        duration: '~25 min',
        description:
          'Circles, roles, consent-based decision-making, and double-linking. The most accessible introduction to sociocratic governance.',
        uncertain: true,
      },
      {
        title: 'Community land trusts explained',
        channel: 'National Community Land Trust Network',
        duration: '~20 min',
        description:
          'How CLTs separate land and home ownership, ensure permanent affordability, and create governance structures. Directly applicable to intentional communities.',
        uncertain: true,
      },
      {
        title: 'Facilitating group consensus',
        channel: 'Seeds for Change',
        duration: '~30 min',
        description:
          'Practical facilitation techniques: temperature checks, fishbowl discussions, gradients of agreement, and managing blocking concerns.',
        uncertain: true,
      },
    ],
    project: {
      title: 'Draft your community\'s governance documents',
      body: 'Working with your forming group, draft the core governance documents: decision-making process, conflict resolution procedure, membership criteria, financial agreements, and amendment process. Run at least three governance simulations (fictional scenarios that test your processes) before finalizing. Then consult a cooperative or CLT attorney.',
      cost: '$500–2000 for legal review',
      time: 'Several months of group work',
    },
    books: [
      {
        title: 'Creating a Life Together',
        author: 'Diana Leafe Christian',
        annotation:
          'The most practical book on starting an intentional community. Direct about why communities fail and what the successful ones do differently.',
      },
      {
        title: 'Facilitator\'s Guide to Participatory Decision-Making',
        author: 'Sam Kaner',
        annotation:
          'The definitive facilitation manual. The "groan zone" model of group decision-making is useful in any collaborative context.',
      },
    ],
    related: [
      { label: 'Community formation', href: '/the-onramp/community' },
      { label: 'Soft skills: consensus', href: '/the-onramp/soft-skills/consensus-facilitation' },
      { label: 'Soft skills: conflict resolution', href: '/the-onramp/soft-skills/conflict-resolution' },
    ],
  },
];

export function getSkillPage(phase: string, domain: string): SkillPage | undefined {
  return skillPages.find((p) => p.phase === phase && p.domain === domain);
}

export function getSkillsByPhase(phase: string): SkillPage[] {
  return skillPages.filter((p) => p.phase === phase);
}

export const phases = [
  { slug: 'phase-1', label: 'Phase 1: Foundation', domains: ['food', 'water', 'energy', 'waste', 'construction'] },
  { slug: 'phase-2', label: 'Phase 2: Intermediate', domains: ['food', 'water', 'energy', 'construction'] },
  { slug: 'phase-3', label: 'Phase 3: Advanced', domains: ['food', 'water', 'energy', 'construction', 'governance'] },
];
