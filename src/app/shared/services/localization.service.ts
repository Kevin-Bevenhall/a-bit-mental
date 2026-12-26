import { Service } from '@angular/core';

export type Language = 'en' | 'sv';

@Service()
export class LocalizationService {}

export const TRANSLATIONS = {
  Cancel: { sv: 'Avbryt' },
  Close: { sv: 'Stäng' },
  Create: { sv: 'Skapa' },
  Information: { sv: 'Information' },
  Save: { sv: 'Spara' },
  SaveAndClose: { en: 'Save and close', sv: 'Spara och stäng' },
  Search: { sv: 'Sök' },
  Products: { sv: 'Produkter' },
  Orders: { sv: 'Beställningar' },
  PinMenu: { en: 'Pin menu', sv: 'Fäst meny' },
  UnpinMenu: { en: 'Unpin menu', sv: 'Lossa meny' },
  UnsavedChanges: { en: 'Unsaved changes', sv: 'Osparade ändringar' },
  UnsavedChangesConfirm: {
    en: 'There are unsaved changes, are you sure you want to discard them?',
    sv: 'Det finns osparade ändringar, är du säker på att du vill lämna? '
  },
  Yes: { sv: 'Ja' }
} satisfies Record<string, TranslationText>;

export type TranslationText = { sv: string; en?: string };
