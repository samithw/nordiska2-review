import { cleantechHighlights } from './cleantechHighlights';

export interface MobileHeroSlide {
 headline: string; image: string; alt: string; label: string; copy: string; cta: string; url: string;
}
interface Highlight {
 headline: string; editorialImage: string; imageAlt?: string; name: string; category: string;
 description: string; summary?: string; cta: string; url: string;
}
const normalize = (items: Highlight[]): MobileHeroSlide[] => items.map(item => ({
 headline: item.headline.replaceAll('\n', ' '), image: item.editorialImage,
 alt: item.imageAlt || item.name, label: item.category,
 copy: item.summary || item.description.match(/^.*?[.!?](?:\s|$)/)?.[0].trim() || item.description,
 cta: item.cta, url: item.url,
}));
export function mobileHeroSlides(): MobileHeroSlide[] {
 return normalize(cleantechHighlights);
}
