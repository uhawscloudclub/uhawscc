/**
 * Sponsors (companies) and partner student organizations, shown in the
 * "Sponsors & partners" section on /community (and on the homepage once
 * there is at least one).
 *
 * To add one, once they have agreed to be listed:
 *   1. Save their logo in src/assets/partners/ (SVG or PNG, transparent
 *      background preferred; it sits on a light tile).
 *   2. Import it below and add an entry: name, their website, the logo.
 * Order is display order. Only list organizations that said yes.
 */
export interface Partner {
  name: string;
  /** Their website; opens in a new tab. */
  url: string;
  /** Imported logo asset URL. */
  logo: string;
}

// Example (keep commented until real):
// import exampleLogo from '@/assets/partners/example-co.svg';
// { name: 'Example Co', url: 'https://example.com', logo: exampleLogo },

export const SPONSORS: readonly Partner[] = [];

export const ORG_PARTNERS: readonly Partner[] = [];
