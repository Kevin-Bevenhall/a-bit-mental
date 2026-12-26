import { Service } from '@angular/core';

export type Language = 'en' | 'sv';

@Service()
export class LocalizationService {}

export type TranslationText = { sv: string; en?: string };

export const TRANSLATIONS = {
  Search: { sv: 'Sök' },
  Products: { sv: 'Produkter' },
  Orders: { sv: 'Beställningar' },
  PinMenu: { en: 'Pin menu', sv: 'Fäst meny' },
  UnpinMenu: { en: 'Unpin menu', sv: 'Lossa meny' },
} satisfies Record<string, TranslationText>;
