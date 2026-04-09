export type ResourcePage = {
  slug: string;
  title: string;
  description: string;
  comingSoon: boolean;
};

export const resourcePages: ResourcePage[] = [
  {
    slug: 'books',
    title: 'Books',
    description: 'A curated reading list spanning food production, water systems, energy, natural building, and community formation. These are the books we return to. Also noted here: the CD3WD Project, a digitized library of thousands of technical how-to documents for practical development work: water, agriculture, construction, health, and more. Originally compiled for development contexts; practically a complete offline reference library for community self-sufficiency. Available at villageearth.org or via archive.org searches for "CD3WD."',
    comingSoon: true,
  },
  {
    slug: 'videos',
    title: 'Videos',
    description: 'Recommended video channels and individual videos for each track. Most are free. Most are more useful than courses.',
    comingSoon: true,
  },
  {
    slug: 'workshops',
    title: 'Workshops',
    description: 'Hands-on workshops, PDC courses, natural building intensives, and community formation retreats, organized by topic and region.',
    comingSoon: true,
  },
  {
    slug: 'communities',
    title: 'Communities to visit',
    description: 'Established intentional communities that welcome visitors. See what a real community looks like before you build one.',
    comingSoon: true,
  },
];

export function getResourcePage(slug: string): ResourcePage | undefined {
  return resourcePages.find((p) => p.slug === slug);
}
