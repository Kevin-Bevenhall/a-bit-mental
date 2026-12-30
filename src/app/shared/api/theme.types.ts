import { Constants, Enums } from '@shared/api/_database.types';

export const THEMES = Constants.public.Enums.theme;
export type Theme = Enums<'theme'>;

export const MODES = ['system', 'light', 'dark'] as const;
export type Mode = (typeof MODES)[number];
