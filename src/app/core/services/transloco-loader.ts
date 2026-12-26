import { Service } from '@angular/core';
import { TranslocoLoader } from '@jsverse/transloco';
import { Language, TRANSLATIONS, TranslationText } from '@shared/services/localization.service';

@Service()
export class TranslocoHttpLoader implements TranslocoLoader {
  getTranslation(language: Language) {
    return Promise.resolve(
      Object.fromEntries(
        Object.entries<TranslationText>(TRANSLATIONS).map(([key, text]) => [
          key,
          text[language] ?? key,
        ]),
      ),
    );
  }
}
