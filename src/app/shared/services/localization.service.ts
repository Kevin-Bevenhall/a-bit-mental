import { Service } from '@angular/core';

export type Language = 'en' | 'sv';

@Service()
export class LocalizationService {}

export const TRANSLATIONS = {
  Cancel: { sv: 'Avbryt' },
  Create: { sv: 'Skapa' },
  Information: { sv: 'Information' },
  Save: { sv: 'Spara' },
  SaveAndClose: { en: 'Save and close', sv: 'Spara och stäng' },
  Search: { sv: 'Sök' },
  Products: { sv: 'Produkter' },
  Orders: { sv: 'Beställningar' },
  PinMenu: { en: 'Pin menu', sv: 'Fäst meny' },
  UnpinMenu: { en: 'Unpin menu', sv: 'Lossa meny' }
} satisfies Record<string, TranslationText>;

export type TranslationText = { sv: string; en?: string };
