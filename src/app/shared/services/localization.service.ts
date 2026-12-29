import { computed, effect, inject, Service } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { Language } from '@shared/api/language.types';

@Service()
export class LocalizationService {
  private transloco = inject(TranslocoService);

  readonly language = computed(() => this.transloco.activeLang() as Language);

  setLanguage(language: Language) {
    this.transloco.setActiveLang(language);
  }

  constructor() {
    effect(() => (document.documentElement.lang = this.language()));
  }
}

export type TranslationText = { sv: string; en?: string };

export const TRANSLATIONS = {
  All: { sv: 'Alla' },
  Settings: { sv: 'Inställningar' },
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
  Product: { sv: 'Produkt' },
  PriceSek: { en: 'Price (SEK)', sv: 'Pris (kr)' },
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
  Name: { sv: 'Namn' },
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
  Clear: { sv: 'Rensa' },
  SomethingWentWrong: { en: 'Something went wrong', sv: 'Något gick fel' },
  LoadFailed: { en: 'Could not load {{ entity }}', sv: 'Kunde inte ladda {{ entity }}' },
  SaveFailed: { en: 'Could not save {{ entity }}', sv: 'Kunde inte spara {{ entity }}' },
  CreateFailed: { en: 'Could not create {{ entity }}', sv: 'Kunde inte skapa {{ entity }}' },
  DeleteFailed: { en: 'Could not delete {{ entity }}', sv: 'Kunde inte ta bort {{ entity }}' },
  UploadFailed: { en: 'Upload failed', sv: 'Uppladdningen misslyckades' },
  Measurements: { sv: 'Mått' },
  MeasurementNotes: { en: 'Measurement notes', sv: 'Måttanteckningar' },
  Theme: { sv: 'Tema' },
  Language: { sv: 'Språk' },
  Account: { sv: 'Konto' },
  Sv: { en: 'Svenska', sv: 'Svenska' },
  En: { en: 'English', sv: 'English' },
  Azure: { sv: 'Azurblå' },
  Blue: { sv: 'Blå' },
  Cyan: { sv: 'Cyan' },
  SpringGreen: { en: 'Spring green', sv: 'Vårgrön' },
  Green: { sv: 'Grön' },
  Chartreuse: { sv: 'Limegrön' },
  Yellow: { sv: 'Gul' },
  Orange: { sv: 'Orange' },
  Red: { sv: 'Röd' },
  Rose: { sv: 'Rosa' },
  Magenta: { sv: 'Magenta' },
  Violet: { sv: 'Violett' },
  Swedish: { sv: 'Svenska' },
  English: { sv: 'Engelska' },
  SignIn: { en: 'Sign in', sv: 'Logga in' },
  SignOut: { en: 'Sign out', sv: 'Logga ut' },
  SignOutConfirm: { en: 'Are you sure you want to sign out?', sv: 'Är du säker på att du vill logga ut?' },
  Email: { sv: 'E-post' },
  Password: { sv: 'Lösenord' },
  ShowPassword: { en: 'Show password', sv: 'Visa lösenord' },
  HidePassword: { en: 'Hide password', sv: 'Dölj lösenord' },
  WrongEmailOrPassword: { en: 'Wrong email or password', sv: 'Fel e-post eller lösenord' },
  Image: { sv: 'Bild' },
  Images: { sv: 'Bilder' },
  Details: { sv: 'Detaljer' },
  Add: { sv: 'Lägg till' },
  MainImage: { en: 'Main image', sv: 'Omslag' },
  DeleteImage: { en: 'Delete image', sv: 'Ta bort bild' },
  DeleteImageConfirm: {
    en: 'Are you sure you want to delete the image?',
    sv: 'Är du säker på att du vill ta bort bilden?'
  },
  MoveLeft: { en: 'Move left', sv: 'Flytta åt vänster' },
  MoveRight: { en: 'Move right', sv: 'Flytta åt höger' },
  Shop: { sv: 'Shop' },
  Shipping: { sv: 'Leverans' },
  Privacy: { sv: 'Integritet' },
  Gallery: { sv: 'Galleri' },
  About: { sv: 'Om' },
  Returns: { sv: 'Returer' },
  AboutMe: { en: 'About me', sv: 'Om mig' }
} satisfies Record<string, TranslationText>;
