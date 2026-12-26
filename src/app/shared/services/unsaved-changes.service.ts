import { Service } from '@angular/core';

@Service()
export class UnsavedChangesService {
  private check: (() => boolean) | null = null;

  register(check: () => boolean) {
    this.check = check;
  }

  unregister(check: () => boolean) {
    if (this.check === check) {
      this.check = null;
    }
  }

  hasUnsavedChanges() {
    return this.check?.() ?? false;
  }
}
