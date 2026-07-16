// content/articles.ts
// NOTE: This is our "CMS". Every headline and paragraph lives here, in code.
// To change any word on the site, a developer edits this file and redeploys.

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  heroImage: string;
  body: string[]; // each string is a paragraph
};

export const articles: Article[] = [
  {
    slug: "fjords-of-norway",
    title: "Fjords of Norway",
    excerpt: "Cruising past cliffs that fall straight into impossibly still water.",
    heroImage: "https://images.unsplash.com/photo-1601439678777-b2b3c56fa627?w=1200&q=80",
    body: [
      "The Norwegian fjords are what happens when glaciers spend a few million years carving the coastline into cathedrals of rock and water.",
      "We started in Bergen, took the train to Flåm, and boarded a small electric ferry that slipped silently between the cliffs of the Aurlandsfjord.",
      "By evening the light went gold, the water went black, and the only sound was the wake folding back on itself.",
    ],
  },
  {
    slug: "streets-of-lisbon",
    title: "Streets of Lisbon",
    excerpt: "Yellow trams, tiled facades, and the best custard tart of your life.",
    heroImage: "https://images.unsplash.com/photo-1585208798174-6cedd86e019a?w=1200&q=80",
    body: [
      "Lisbon is a city built on seven hills and, apparently, a national commitment to beautiful tile.",
      "Ride tram 28 end to end, get off in Alfama, and let yourself get lost in the alleys until you smell the pastéis de nata.",
      "Finish at a miradouro at sunset with a glass of vinho verde. The whole city glows.",
    ],
  },
  {
    slug: "surfing-san-diego",
    title: "Surfing in San Diego Now",
    excerpt: "Dawn patrol at the break, wetsuit still cold from yesterday.",
    heroImage: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=1200&q=80",
    body: [
      "San Diego wakes up early when the swell is good.",
      "We paddled out at first light and traded waves until our arms gave out.",
    ],
  },
   {
    slug: "surfing-san-diego",
    title: "Surfing in San Diego Now",
    excerpt: "Dawn patrol at the break, wetsuit still cold from yesterday.",
    heroImage: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=1200&q=80",
    body: [
      "San Diego wakes up early when the swell is good.",
      "We paddled out at first light and traded waves until our arms gave out.",
    ],
  },
];

// Helper: find one article by its slug
export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

