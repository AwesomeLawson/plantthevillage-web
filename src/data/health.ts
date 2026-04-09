export type HealthPage = {
  phase: 'phase-1' | 'phase-2';
  topic: string;
  title: string;
  overview: string;
  sections: { heading: string; body: string }[];
  related: { label: string; href: string }[];
};

export const healthPages: HealthPage[] = [
  // Phase 1: Household preparedness
  {
    phase: 'phase-1',
    topic: 'first-aid',
    title: 'First aid and CPR',
    overview:
      'Scope: First aid certification covers stabilization and care until professional help arrives. It is not medical practice and does not substitute for emergency medical services. Getting certified is a baseline competency every household member should have, the same way knowing how to use a fire extinguisher is baseline safety. It is inexpensive, widely available, and directly useful.',
    sections: [
      {
        heading: 'Getting certified',
        body: 'The American Red Cross and the American Heart Association both offer first aid and CPR certification courses. Most run four to eight hours and include both classroom instruction and hands-on skills practice. Community education programs, fire departments, and many employers offer discounted or subsidized courses. The course covers cardiopulmonary resuscitation, automated external defibrillator use, choking response, wound care, and response to common emergencies. Certification is typically valid for two years, after which a renewal course is required to maintain currency.',
      },
      {
        heading: 'What certification covers and what it does not',
        body: 'First aid certification teaches you to recognize emergencies, call for professional help, and provide support until that help arrives. It covers a defined set of interventions, CPR, AED use, bleeding control, shock management, that have been shown to improve outcomes in the interval before emergency medical services arrive. It does not cover diagnosis, medication administration, wound closure, or any clinical judgment. A certified first aider is not a healthcare provider. The certification\'s value is in that specific interval: the time between when something happens and when a paramedic or emergency physician arrives.',
      },
      {
        heading: 'Building a well-stocked first aid kit',
        body: 'A basic household first aid kit should include: adhesive bandages in multiple sizes, sterile gauze pads and rolls, medical tape, antiseptic wipes, antibiotic ointment, elastic bandages, disposable gloves (multiple pairs), a digital thermometer, scissors and tweezers, a CPR face shield or mask, and a first aid reference card. Commercial first aid kits are a reasonable starting point; review the contents and add anything missing. A kit that has been depleted and not restocked is worse than no kit, because it creates false confidence. Assign someone in the household to review and restock the kit twice a year. The Hesperian Foundation\'s *Where There Is No Doctor* is a free, multilingual community health handbook designed for situations with limited access to professional care. Download a copy at hesperian.org and keep it with your first aid kit. It covers diagnosis, treatment, and when to seek care across a wide range of common conditions.',
      },
      {
        heading: 'Maintaining certification currency',
        body: 'CPR and first aid techniques are updated periodically as research improves the evidence base. Allowing certification to lapse means your skills may be based on outdated protocols. Schedule renewal before your certification expires rather than after. In a community setting, aim for multiple people with current certification, not just one. If the one certified person is the patient, the certification is useless.',
      },
    ],
    related: [
      { label: 'Home pharmacy', href: '/the-onramp/health/phase-1/preparedness' },
      { label: 'Knowing when to refer out', href: '/the-onramp/health/phase-1/referral' },
      { label: 'Wilderness medicine', href: '/the-onramp/health/phase-2/wilderness-medicine' },
      { label: 'Health and care in the community', href: '/the-onramp/community/health-and-care' },
      { label: 'Where There Is No Doctor (free PDF, hesperian.org)', href: 'https://hesperian.org/books-and-resources/' },
    ],
  },
  {
    phase: 'phase-1',
    topic: 'herbalism',
    title: 'Home herb garden',
    overview:
      'Scope: Medicinal herbs used in the ways described here, teas, tinctures, simple topical preparations, are complementary to conventional medical care, not a replacement for it. This page covers what is legal, safe, and well within the range of traditional home practice. Nothing here should be interpreted as advice to self-treat serious illness or to discontinue prescribed medications.',
    sections: [
      {
        heading: 'Starting a medicinal herb garden',
        body: 'A small medicinal herb garden can be maintained in a modest outdoor space or in containers. The most useful herbs to start with are well-studied, widely available, and easy to grow: calendula (wound healing and anti-inflammatory topical use), echinacea (immune support, best used at onset of illness), elderberry (antiviral preparations, particularly elderberry syrup), chamomile (digestive calming and gentle sleep support), tulsi or holy basil (adaptogenic, stress support), lemon balm (calming, antiviral, pleasant as a tea), and peppermint (digestive, headache relief as a topical, cooling). All of these are safe for most adults at typical preparation strengths and have a long history of household use.',
      },
      {
        heading: 'Basic preparations: teas, tinctures, and salves',
        body: 'An infusion (tea) is the simplest preparation: dried herb steeped in hot water for five to fifteen minutes, strained and consumed. A decoction simmers harder plant material, roots, bark, seeds, for twenty to forty minutes to extract active constituents. A tincture extracts plant compounds into alcohol: fresh or dried herb in a jar covered with 80-proof or higher vodka, strained after four to six weeks. Tinctures are more concentrated and shelf-stable than teas. A salve combines an herb-infused oil (herb steeped in olive or coconut oil for several weeks or using a slow-cooker method) with beeswax to create a topical preparation. Calendula salve for minor wounds and dry skin is a good first project.',
      },
      {
        heading: 'Drying and storing herbs',
        body: 'Harvest herbs in the morning after dew has dried but before the heat of the day drives off volatile oils. Small-leaved herbs can be bundled and hung in a warm, well-ventilated space away from direct light. Larger-leaved herbs and flowers do better spread on screens. Herbs are sufficiently dry when they crumble rather than bend. Store dried herbs in glass jars with tight lids, away from light and heat. Label with the herb name and harvest date. Most dried herbs retain good potency for one to two years.',
      },
      {
        heading: 'The scope boundary',
        body: 'Home herbalism at this level, kitchen gardens and simple preparations for common everyday complaints, sits squarely within a long tradition of household health practice and carries minimal risk when herbs are correctly identified and used at customary strengths. What it does not cover is the use of herbs as primary treatment for diagnosed medical conditions, or use in combination with prescription medications without checking for interactions. Herb-drug interactions are real and in some cases clinically significant. See the expanded herbalism page for more on this topic.',
      },
    ],
    related: [
      { label: 'Nutrition and food as medicine', href: '/the-onramp/health/phase-1/nutrition' },
      { label: 'Expanded herbalism', href: '/the-onramp/health/phase-2/herbalism-advanced' },
      { label: 'Knowing when to refer out', href: '/the-onramp/health/phase-1/referral' },
    ],
  },
  {
    phase: 'phase-1',
    topic: 'nutrition',
    title: 'Nutrition and food as medicine',
    overview:
      'This page does not prescribe a diet. It offers a framework for thinking about food as part of health infrastructure, something a household and community can design deliberately, the same way you design water or energy systems. The research on nutrition and long-term health outcomes is large and not always consistent in its specifics, but several principles are robust enough to shape reasonable decisions.',
    sections: [
      {
        heading: 'The relationship between what you grow and eat and long-term health',
        body: 'A community that grows a significant portion of its own food has more direct control over what that food is, how it was raised, and when it was harvested. Fresh vegetables harvested and eaten the same day retain more nutritional value than produce that traveled days in refrigerated transport. Diversity in the garden produces diversity in the diet, which supports a broader range of micronutrients and gut bacteria. These are not dramatic effects, but they compound over time. The food system is health infrastructure before it is anything else.',
      },
      {
        heading: 'Anti-inflammatory eating',
        body: 'Chronic low-grade inflammation is implicated in a wide range of long-term health conditions. Dietary patterns associated with lower inflammatory markers consistently include: abundant vegetables and fruits, whole grains over refined grains, legumes, olive oil as a primary fat, fish over processed meat, and minimal sugar and ultra-processed foods. These patterns also tend to be the dietary traditions of populations with the longest healthy lifespans. The specifics of individual diets vary; the general direction of evidence is consistent.',
      },
      {
        heading: 'Fermented foods',
        body: 'Traditionally fermented foods, yogurt, kefir, sauerkraut, kimchi, miso, sourdough bread, contribute live cultures to the gut microbiome, which is increasingly understood to be central to immune function, mental health, and metabolic health. They are also among the oldest preserved foods in human tradition, easily produced at home or community scale, and naturally integrated into any food preservation practice. Including a range of fermented foods in regular diet is low-cost, low-risk, and well-supported by current research.',
      },
      {
        heading: 'Food diversity as health infrastructure',
        body: 'Dietary diversity, the range of different plant foods consumed, is associated with gut microbiome diversity, which is associated with a range of health outcomes. A garden that grows fifty varieties of vegetables, herbs, and fruit trees provides a more diverse nutritional base than one that grows five. This argument for diversity in food production overlaps with the agricultural argument for diversity: resilience, redundancy, and reduced dependence on any single crop or system. The health and agricultural cases for a diverse growing system reinforce each other.',
      },
    ],
    related: [
      { label: 'Home herb garden', href: '/the-onramp/health/phase-1/herbalism' },
      { label: 'Preventive health systems', href: '/the-onramp/health/phase-2/prevention' },
      { label: 'Food (phase 1)', href: '/the-onramp/skills/phase-1/food' },
    ],
  },
  {
    phase: 'phase-1',
    topic: 'mental-health',
    title: 'Mental health first aid',
    overview:
      'Scope: Mental health first aid is not therapy. It is the capacity to recognize signs of mental health crisis in yourself and others, provide basic non-clinical support, and connect people to professional help when it is needed. Like physical first aid, its value is in the interval before professional care is available, and in reducing the barriers that prevent people from seeking that care.',
    sections: [
      {
        heading: 'The Mental Health First Aid course',
        body: 'Mental Health First Aid is a formal eight-hour certification course taught in many communities through health departments, nonprofits, and employers. It covers how to recognize the signs and symptoms of common mental health conditions, depression, anxiety, psychosis, substance use, and how to respond. The core skill is the ALGEE action plan: Assess for risk of suicide or harm, Listen non-judgmentally, Give reassurance and information, Encourage appropriate professional help, Encourage self-help and other support strategies. Certification is valid for three years. Getting multiple community members certified creates the same kind of redundancy that multiple first aid certifications provide.',
      },
      {
        heading: 'Recognizing signs of crisis',
        body: 'Recognizing a mental health crisis early, before it escalates, depends on familiarity and attention. People who are known, whose normal baseline is understood, are easier to notice when something changes. Close community living, which brings people into regular contact, is actually an advantage in mental health first response: changes in behavior, withdrawal, sleep disruption, and expressions of hopelessness are more visible among people who see each other regularly. This does not require clinical training, it requires paying attention and being willing to ask direct questions.',
      },
      {
        heading: 'Basic de-escalation',
        body: 'De-escalation in a mental health crisis, whether someone is in acute distress, experiencing symptoms of psychosis, or expressing suicidal ideation, relies on a small set of principles: reduce stimulation, stay calm, speak slowly and clearly, do not argue with the person\'s experience of reality, stay present, and keep asking what they need. Do not leave someone in acute crisis alone. If you are concerned about immediate safety, call emergency services. The instinct to manage a crisis without involving outside help can delay access to care that is genuinely needed.',
      },
      {
        heading: 'Community culture and stigma',
        body: 'The most durable contribution a community can make to mental health is a culture in which asking for help is ordinary, signs of struggle are met with concern rather than judgment, and the subject is not treated as separate from other health. Communities where people feel they must manage mental health difficulties privately and invisibly have higher rates of crisis because problems compound without support. Making mental health a normal topic in community life, in the same way physical health is discussed, reduces the barriers to early help-seeking.',
      },
    ],
    related: [
      { label: 'Knowing when to refer out', href: '/the-onramp/health/phase-1/referral' },
      { label: 'Preventive health systems', href: '/the-onramp/health/phase-2/prevention' },
      { label: 'Health and care in the community', href: '/the-onramp/community/health-and-care' },
      { label: 'Soft skills: emotional intelligence', href: '/the-onramp/soft-skills/emotional-intelligence' },
    ],
  },
  {
    phase: 'phase-1',
    topic: 'preparedness',
    title: 'Home pharmacy',
    overview:
      'A well-stocked home pharmacy reduces dependence on emergency pharmacy runs for routine illness management and provides a buffer during supply disruptions. It is not a substitute for prescription medications or for professional medical evaluation when those are needed. The goal is to have what you need for common, self-limiting conditions and the tools to recognize when something requires more than what you have at home.',
    sections: [
      {
        heading: 'What to stock and why',
        body: 'Core over-the-counter supplies: a fever reducer and pain reliever (acetaminophen and ibuprofen, which work differently and can complement each other), antihistamines for allergic reactions, a decongestant, an antidiarrheal, oral rehydration salts (homemade or commercial), antacids, a topical antifungal, and hydrocortisone cream for minor skin reactions. Wound care: the items in a well-stocked first aid kit (see that page) plus sterile saline for wound irrigation. Keep a thermometer, a blood pressure cuff if anyone in the household has hypertension, and a pulse oximeter, a small, inexpensive device that measures blood oxygen saturation and can provide early warning of respiratory conditions.',
      },
      {
        heading: 'Oral rehydration',
        body: 'Dehydration from diarrhea and vomiting is a leading cause of preventable death globally and a significant risk in anyone who is very young, elderly, or already compromised. Oral rehydration solution, water with the right balance of salt and sugar to promote absorption, is more effective than plain water for rehydrating a person who has been losing fluids. Commercial packets are inexpensive and shelf-stable. The World Health Organization formula for homemade solution is one liter of water with six level teaspoons of sugar and one-half teaspoon of salt. Knowing this and having the ingredients available is a genuine preparedness item.',
      },
      {
        heading: 'Prescription preparedness',
        body: 'For household members who take maintenance medications, for blood pressure, diabetes, thyroid conditions, psychiatric conditions, seizures, maintaining a thirty-day supply buffer is important emergency preparedness. Talk to your prescriber about this explicitly; many will write a slightly larger supply given a clear preparedness rationale. Keep a written list of all current medications, dosages, and prescribing providers, stored somewhere accessible to all household members and to any emergency responder.',
      },
      {
        heading: 'Knowing your family health history',
        body: 'A documented family health history, conditions that run in the family, known allergies, blood types if known, is useful both for preventive care decisions and for any emergency situation where a provider needs to quickly understand a patient\'s background. This information is most useful in a portable format: a document that household members can access without power or internet. Review and update it annually or when something significant changes.',
      },
      {
        heading: 'Air quality and the Corsi-Rosenthal box',
        body: 'Indoor air quality is an underrated health variable, particularly during wildfire smoke events, high pollen periods, or respiratory illness circulation. A Corsi-Rosenthal box, a DIY air filtration cube made from four standard MERV-13 furnace filters and a box fan, costs around $60–80 in materials and performs comparably to commercial air purifiers costing several hundred dollars. Build instructions are freely available and the design is proven. For a household or community preparing for smoke seasons or pandemic conditions, several of these distributed through a space provide meaningful protection. Search "Corsi-Rosenthal box build" for current instructions.',
      },
    ],
    related: [
      { label: 'First aid and CPR', href: '/the-onramp/health/phase-1/first-aid' },
      { label: 'Knowing when to refer out', href: '/the-onramp/health/phase-1/referral' },
      { label: 'Health record-keeping', href: '/the-onramp/health/phase-2/records' },
    ],
  },
  {
    phase: 'phase-1',
    topic: 'referral',
    title: 'Knowing when to refer out',
    overview:
      'This is the most important page in the health track. All the other pages, first aid, herbalism, nutrition, mental health first aid, home pharmacy, exist within a clear boundary: they cover what household members can do safely and legally before and between professional medical care. Knowing when that boundary has been reached, and acting on that knowledge promptly, is the skill that ties the entire track together.',
    sections: [
      {
        heading: 'The clearest signals',
        body: 'Some symptoms require immediate professional evaluation regardless of what else you have tried or know: chest pain, especially with exertion or radiating to the arm or jaw; difficulty breathing that is not explained by a known condition; altered consciousness or extreme confusion; a seizure in someone without a known seizure disorder; a suspected stroke (sudden face drooping, arm weakness, speech difficulty, remember FAST); severe allergic reaction with throat tightening or difficulty breathing; severe bleeding that does not stop with direct pressure; a fall or injury with possible head, neck, or spine involvement. In any of these situations, call emergency services before trying to manage the situation yourself.',
      },
      {
        heading: 'Symptoms that warrant prompt evaluation',
        body: 'Beyond acute emergencies, there is a category of symptoms that may not require calling 911 but do require same-day or next-day professional evaluation: high fever in infants under three months, any fever above 103°F that does not respond to fever reducers, severe or worsening abdominal pain, signs of infection (increasing redness, warmth, swelling, discharge, or red streaking from a wound), dehydration that is not improving with oral rehydration, and any mental health symptom that involves a concern about harm to self or others. The instinct to "wait and see" is appropriate for many minor complaints; it is dangerous for these.',
      },
      {
        heading: 'Building relationships before you need them urgently',
        body: 'The time to establish a relationship with a primary care provider is before you need emergency care. A provider who knows your history can evaluate you more accurately and faster than one seeing you for the first time in a crisis. For community members in rural or semi-rural settings, identify the nearest urgent care and emergency department before you need them. Know the fastest route. Know what the nearest hospital is capable of and what it is not, rural critical access hospitals have different capabilities than regional trauma centers.',
      },
      {
        heading: 'The cultural aspect of seeking care',
        body: 'Communities organized around self-sufficiency can develop a culture where seeking professional medical help is seen as failure. This is a dangerous bias. Self-sufficiency in health means being well-prepared for common situations, not refusing professional care when professional care is what the situation requires. Celebrating the use of good judgment, including the judgment to call for help, is a more accurate expression of preparedness than celebrating stoic refusal. The most prepared community is the one whose members know exactly when they are out of their depth.',
      },
    ],
    related: [
      { label: 'First aid and CPR', href: '/the-onramp/health/phase-1/first-aid' },
      { label: 'Mental health first aid', href: '/the-onramp/health/phase-1/mental-health' },
      { label: 'Wilderness medicine', href: '/the-onramp/health/phase-2/wilderness-medicine' },
      { label: 'Health and care in the community', href: '/the-onramp/community/health-and-care' },
    ],
  },
  // Phase 2: Deeper preparation
  {
    phase: 'phase-2',
    topic: 'wilderness-medicine',
    title: 'Wilderness medicine',
    overview:
      'Scope: Wilderness medicine training is designed for situations where definitive medical care is more than one hour away. In an urban or suburban setting where 911 response is available, call 911. Wilderness First Responder and related certifications are for backcountry situations, remote communities, and gap coverage between when something happens and when professional care arrives. They are not a substitute for emergency medical services where those services exist.',
    sections: [
      {
        heading: 'Certification levels',
        body: 'Wilderness First Aid (WFA) is a sixteen-hour course covering the basics of patient assessment and management in remote settings. Wilderness Advanced First Aid (WAFA) is a twenty to twenty-four hour course with more depth. Wilderness First Responder (WFR) is the standard for serious backcountry work and community preparedness: seventy to eighty hours, covering patient assessment, trauma management, medical emergencies, evacuation decisions, and improvised equipment. WFR certification is a significant investment in time and cost, but it provides genuine capability for situations where professional care is not quickly available. NOLS, SOLO, and Wilderness Medical Associates all offer reputable courses.',
      },
      {
        heading: 'What wilderness medicine training covers',
        body: 'WFR-level training covers patient assessment (head-to-toe survey, vital signs, mechanisms of injury), trauma management (wound care, improvised splinting for fractures, managing bleeding and shock), environmental emergencies (hypothermia, hyperthermia, altitude illness, lightning injuries), medical emergencies (anaphylaxis, diabetic emergencies, seizures, cardiac events, respiratory emergencies), and evacuation decision-making. The training is explicitly designed for the gap between occurrence and definitive care, how to keep a patient stable and make the best decisions available with the resources on hand.',
      },
      {
        heading: 'Improvised equipment and techniques',
        body: 'One of the practical skills in wilderness medicine is improvising patient care with available materials. Splinting a suspected fracture with a sleeping pad and bandanas. Building a litter from poles and jackets. Managing a dislocated shoulder in a setting where waiting for evacuation is not safe. These skills are genuinely useful in any situation where standard medical equipment is not immediately available, including natural disasters, serious accidents in rural settings, or any situation where professional response is delayed.',
      },
      {
        heading: 'Integration with community preparedness',
        body: 'A community with several WFR-certified members has substantial medical response capacity for common emergencies, particularly in any situation that disrupts normal emergency services. The training is most valuable when it is combined with a stocked medical kit, clear protocols for who responds and how, and regular practice. Skills that are never used are skills that decay; periodic scenario-based practice maintains proficiency between uses.',
      },
    ],
    related: [
      { label: 'First aid and CPR', href: '/the-onramp/health/phase-1/first-aid' },
      { label: 'Knowing when to refer out', href: '/the-onramp/health/phase-1/referral' },
      { label: 'Health and care in the community', href: '/the-onramp/community/health-and-care' },
      { label: 'Health record-keeping', href: '/the-onramp/health/phase-2/records' },
    ],
  },
  {
    phase: 'phase-2',
    topic: 'herbalism-advanced',
    title: 'Expanded herbalism',
    overview:
      'Scope: Expanded home herbalism, a broader medicinal plant repertoire, more sophisticated preparations, a community herb garden, remains within the domain of traditional home practice when practiced responsibly. The critical scope boundary at this level is herb-drug interactions: some medicinal herbs have real and clinically significant interactions with prescription medications. This page treats that topic as essential, not optional.',
    sections: [
      {
        heading: 'Expanding the medicinal plant repertoire',
        body: 'Beyond the beginner garden herbs, a more developed community medicinal garden might include: ashwagandha (adaptogenic root, best as tincture or capsule), valerian (sleep support, strong-smelling tincture), St. John\'s wort (mild to moderate depression and nerve pain, significant drug interactions, see below), skullcap (nervous system calming, anxiety), marshmallow root (soothing for mucous membranes, good for coughs and digestive issues), yarrow (wound healing, fever management), plantain (the weed, not the fruit, excellent topical wound herb), and elderflower and elderberry (antiviral preparations). Each of these has a long history of use and a reasonable safety profile at normal doses. All require correct identification.',
      },
      {
        heading: 'Building a home apothecary',
        body: 'A home apothecary is a well-organized collection of dried herbs, tinctures, prepared salves, and reference materials, maintained with the same care as a well-stocked kitchen. Label everything with the herb name, part used (leaf, root, flower), harvest or purchase date, and preparation date for processed items. Maintain a simple log of what you use and for what. Replace items when they pass their useful life. A disorganized, unlabeled collection of jars is not an apothecary, it is a liability. An organized, well-maintained one is genuinely useful.',
      },
      {
        heading: 'Herb-drug interactions: the critical safety topic',
        body: 'Several commonly used medicinal herbs have real interactions with prescription medications. St. John\'s wort is the most important: it is a significant inducer of cytochrome P450 enzymes and reduces the blood levels of a wide range of medications, including oral contraceptives, anticoagulants, antidepressants, antiretrovirals, and cyclosporine. Someone taking any of these medications should not use St. John\'s wort without their prescriber\'s knowledge. Other significant interactions: ginkgo and garlic with anticoagulants; valerian with sedatives and anesthesia; echinacea should be used cautiously by people on immunosuppressant therapy. The resource for checking interactions is a current herb-drug interaction database or pharmacist consultation, not general herbal websites, which often understate interaction risks.',
      },
      {
        heading: 'Community herb garden as shared resource',
        body: 'A community-scale medicinal herb garden, larger than any single household would maintain, with a wider range of species, organized by use category, is a natural extension of community food production. It supports the home apothecaries of member households, provides material for workshops and education, and over time builds community knowledge of the local medicinal flora. Someone in the community should take primary responsibility for its organization, maintenance, and the training of members who use it.',
      },
    ],
    related: [
      { label: 'Home herb garden', href: '/the-onramp/health/phase-1/herbalism' },
      { label: 'Knowing when to refer out', href: '/the-onramp/health/phase-1/referral' },
      { label: 'Preventive health systems', href: '/the-onramp/health/phase-2/prevention' },
    ],
  },
  {
    phase: 'phase-2',
    topic: 'prevention',
    title: 'Preventive health systems',
    overview:
      'The most effective health strategy a community can pursue is designing its physical and social environment to support health rather than require healthcare. This is not a novel idea, it is the principle behind public health infrastructure. A community that provides conditions for physical activity, social connection, nutritious food, adequate sleep, and manageable stress is doing more for its members\' health than any amount of medical preparedness can compensate for.',
    sections: [
      {
        heading: 'Physical fitness as infrastructure',
        body: 'A community organized around land-based work, food production, construction, maintenance, provides a natural context for physical activity that does not require a gym or a structured exercise regimen. Physical labor builds functional fitness: the strength, endurance, and flexibility that support long-term health and injury resilience. Designing community work to be physically engaging rather than mechanized wherever possible is a genuine health investment. Supplementing physical work with activities that address what manual labor does not, stretching, flexibility, cardiovascular endurance, rounds out the picture.',
      },
      {
        heading: 'Sleep as a health determinant',
        body: 'Chronic sleep deprivation is associated with impaired immune function, increased cardiovascular risk, metabolic disruption, and reduced cognitive performance. The evidence on sleep and health is cleaner than almost any other lifestyle factor. Community design choices that affect sleep quality, noise levels, light exposure, work schedules, shared space acoustics, are health decisions. Taking sleep seriously as a community value, rather than treating it as a personal matter that individuals should manage for themselves, is consistent with taking health seriously.',
      },
      {
        heading: 'Social connection as a health determinant',
        body: 'Loneliness and social isolation have health effects comparable to smoking and obesity. Close, meaningful community relationships, the kind that intentional community is explicitly organized to provide, are among the strongest known protective factors for long-term health and cognitive function. This is not incidental to the project of village formation; it is one of its most powerful health implications. Community cultures that create genuine belonging, where people know each other well and care about each other, are doing preventive health work.',
      },
      {
        heading: 'Stress and community design',
        body: 'Chronic stress is a major driver of long-term health problems. The sources of stress in community life, financial uncertainty, interpersonal conflict, unclear governance, overwhelming workloads, are partially amenable to good community design. Clear governance reduces the anxiety of unresolved disputes. Equitable distribution of work reduces resentment and overload. Financial planning that reduces household vulnerability reduces the chronic background stress of financial precarity. Treating stress reduction as a design goal, not just a personal responsibility, integrates preventive health into community planning.',
      },
    ],
    related: [
      { label: 'Nutrition and food as medicine', href: '/the-onramp/health/phase-1/nutrition' },
      { label: 'Mental health first aid', href: '/the-onramp/health/phase-1/mental-health' },
      { label: 'Health and care in the community', href: '/the-onramp/community/health-and-care' },
      { label: 'Building trust', href: '/the-onramp/community/building-trust' },
    ],
  },
  {
    phase: 'phase-2',
    topic: 'records',
    title: 'Health record-keeping',
    overview:
      'A community whose members maintain accurate, accessible health records is better prepared for every kind of medical situation, from a routine provider visit to an emergency where a member cannot communicate their own history. Health record-keeping is low-cost, requires no special skill, and pays dividends that are difficult to quantify until they are needed urgently.',
    sections: [
      {
        heading: 'What to record for each household member',
        body: 'A basic health record for each community member should include: full legal name and date of birth, blood type if known, current medications with dosages and prescribing providers, known allergies (medications, foods, environmental) and the nature of the reaction, chronic conditions and their management, vaccination history (see below), emergency contacts including primary care provider and any specialists, and any advance directive or medical power of attorney information. This is not a medical record in the clinical sense, it is a summary that a first responder or emergency physician can use to make better decisions faster.',
      },
      {
        heading: 'Vaccination records',
        body: 'Vaccination history is among the most practically important health records to maintain accurately. Tetanus boosters are needed every ten years (or after certain wound types) and are easy to lose track of. Hepatitis A and B vaccination status matters for anyone whose work involves food handling or potential exposure. In a community context, knowing the vaccination status of all members matters for assessing collective vulnerability and for making decisions during disease outbreaks. Store vaccination records in a format that can be produced quickly, not only in an app that requires a specific phone and internet access.',
      },
      {
        heading: 'Portable formats that work without internet',
        body: 'The most useful health record is one that is accessible when it is needed, which includes scenarios without power or internet. A laminated card with each person\'s critical information, medications, allergies, blood type, emergency contacts, that lives in their wallet or is attached to their emergency kit is more reliably available than a phone app. A community-level binder with one page per member, kept in a known location and maintained by one responsible person, provides backup. Digital records backed up locally (not only in the cloud) add another layer.',
      },
      {
        heading: 'Maintenance and responsibility',
        body: 'Health records are only useful if they are current. Assign someone in each household the responsibility for keeping household records updated when medications change, conditions are diagnosed or resolved, or vaccinations are given. At the community level, a health records coordinator, not a clinician, just someone organized and trusted, can ensure that community-level records are maintained and that the system does not decay through neglect. This is a concrete task that can be assigned as a community work contribution.',
      },
    ],
    related: [
      { label: 'Home pharmacy', href: '/the-onramp/health/phase-1/preparedness' },
      { label: 'Wilderness medicine', href: '/the-onramp/health/phase-2/wilderness-medicine' },
      { label: 'Health and care in the community', href: '/the-onramp/community/health-and-care' },
    ],
  },
];

export function getHealthPage(phase: string, topic: string): HealthPage | undefined {
  return healthPages.find((p) => p.phase === phase && p.topic === topic);
}
