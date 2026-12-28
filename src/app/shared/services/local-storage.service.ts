import { Service } from '@angular/core';

@Service()
export class LocalStorageService {
  get<T extends string>(key: string) {
    return localStorage.getItem(key) as T | null;
  }

  set(key: string, value: string) {
    localStorage.setItem(key, value);
  }
}
