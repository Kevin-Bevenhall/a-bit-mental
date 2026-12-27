import { Service } from '@angular/core';

export type Language = 'en' | 'sv';

@Service()
export class LocalizationService {}

export const TRANSLATIONS = {
  All: { sv: 'Alla' },
  ChooseColumns: { en: 'Choose columns', sv: 'Välj kolumner' },
  IncludeInactive: { en: 'Include inactive', sv: 'Inkludera inaktiva' },
  Delete: { sv: 'Ta bort' },
  Edit: { sv: 'Redigera' },
  Refresh: { sv: 'Uppdatera' },
  Cancel: { sv: 'Avbryt' },
  Close: { sv: 'Stäng' },
  CloseMenu: { en: 'Close menu', sv: 'Stäng meny' },
  Create: { sv: 'Skapa' },
  Information: { sv: 'Information' },
  Save: { sv: 'Spara' },
  SaveAndClose: { en: 'Save and close', sv: 'Spara och stäng' },
  Search: { sv: 'Sök' },
  Products: { sv: 'Produkter' },
  Orders: { sv: 'Ordrar' },
  OpenMenu: { en: 'Open menu', sv: 'Öppna meny' },
  PinMenu: { en: 'Pin menu', sv: 'Fäst meny' },
  Price: { sv: 'Pris' },
  UnpinMenu: { en: 'Unpin menu', sv: 'Lossa meny' },
  UnsavedChanges: { en: 'Unsaved changes', sv: 'Osparade ändringar' },
  UnsavedChangesConfirm: {
    en: 'There are unsaved changes, are you sure you want to discard them?',
    sv: 'Det finns osparade ändringar, är du säker på att du vill lämna? '
  },
  Yes: { sv: 'Ja' },
  NameSv: { en: 'Name (sv)', sv: 'Namn (sv)' },
  NameEn: { en: 'Name (en)', sv: 'Namn (eng)' },
  Status: { sv: 'Status' },
  SelectAll: { en: 'Select all', sv: 'Markera alla' },
  SelectRow: { en: 'Select row', sv: 'Markera rad' },
  FromDescriptionSv: { en: 'Description, from (sv)', sv: 'Beskrivning, från (sv)' },
  FromDescriptionEn: { en: 'Description, from (en)', sv: 'Beskrivning, från (eng)' },
  ToDescriptionSv: { en: 'Description, to (sv)', sv: 'Beskrivning, till (sv)' },
  ToDescriptionEn: { en: 'Description, to (en)', sv: 'Beskrivning, till (eng)' },
  ShowingCount: { en: 'Showing {{ count }} objects', sv: 'Visar {{ count }} objekt' },
  SelectedCount: { en: 'Selected: {{ count }}', sv: 'Markerade: {{ count }}' },
  Draft: { sv: 'Utkast' },
  Published: { sv: 'Publicerad' },
  Discontinued: { sv: 'Avvecklad' },
  Sold: { sv: 'Såld' },
  Active: { sv: 'Aktiv' },
  Category: { sv: 'Kategori' },
  CreatedAt: { en: 'Created', sv: 'Skapad' },
  Depth: { sv: 'Djup' },
  DepthNoteSv: { en: 'Depth note (sv)', sv: 'Djupanteckning (sv)' },
  DepthNoteEn: { en: 'Depth note (en)', sv: 'Djupanteckning (eng)' },
  Height: { sv: 'Höjd' },
  HeightNoteSv: { en: 'Height note (sv)', sv: 'Höjdanteckning (sv)' },
  HeightNoteEn: { en: 'Height note (en)', sv: 'Höjdanteckning (eng)' },
  Id: { sv: 'Id' },
  ImageCount: { en: 'Images', sv: 'Bilder' },
  Length: { sv: 'Längd' },
  LengthNoteSv: { en: 'Length note (sv)', sv: 'Längdanteckning (sv)' },
  LengthNoteEn: { en: 'Length note (en)', sv: 'Längdanteckning (eng)' },
  ModifiedAt: { en: 'Modified', sv: 'Ändrad' },
  Width: { sv: 'Bredd' },
  WidthNoteSv: { en: 'Width note (sv)', sv: 'Breddanteckning (sv)' },
  WidthNoteEn: { en: 'Width note (en)', sv: 'Breddanteckning (eng)' },
  Bag: { sv: 'Väska' },
  Accessory: { sv: 'Accessoar' },
  Decor: { sv: 'Dekor' },
  No: { sv: 'Nej' },
  Descriptions: { sv: 'Beskrivningar' },
  Loading: { sv: 'Laddar' },
  DeleteSelectedObjects: { en: 'Delete selected objects', sv: 'Ta bort valda objekt' },
  DeleteSelectedObjectsConfirm: {
    en: 'Are you sure you want to delete the selected objects? This action cannot be undone.',
    sv: 'Är du säker på att du vill ta bort de valda objekten? Åtgärden går inte att ångra.'
  },
  CreateProduct: { en: 'Create product', sv: 'Skapa produkt' },
  None: { sv: 'Ingen' },
  Clear: { sv: 'Rensa' }
} satisfies Record<string, TranslationText>;

export type TranslationText = { sv: string; en?: string };
