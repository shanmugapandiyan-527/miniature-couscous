import pages from "@/data/legacy-pages.json";

export type LegacyPageRecord = {
  slug: string;
  route: string;
  sourceFile: string;
  useSharedChrome: boolean;
  title: string;
  description: string;
  html: string;
};

export const legacyPages = pages as LegacyPageRecord[];

export function getLegacyPage(slug: string) {
  return legacyPages.find((page) => page.slug === slug);
}

export function getLegacyPageByRoute(route: string) {
  return legacyPages.find((page) => page.route === route);
}
