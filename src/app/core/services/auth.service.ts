import { computed, inject, Service, signal } from '@angular/core';
import { SupabaseService } from '@core/services/supabase.service';
import { Session } from '@supabase/supabase-js';

@Service()
export class AuthService {
  private readonly client = inject(SupabaseService).client;

  private readonly session = signal<Session | null>(null);

  readonly user = computed(() => this.session()?.user ?? null);
  readonly isSignedOut = computed(() => this.session() === null);

  constructor() {
    this.client.auth.onAuthStateChange((_event, session) => this.session.set(session));
  }

  async signIn(credentials: { email: string; password: string }) {
    const { error } = await this.client.auth.signInWithPassword(credentials);
    return error;
  }

  async signOut() {
    const { error } = await this.client.auth.signOut();
    return error;
  }

  async isSignedIn(): Promise<boolean> {
    const { data } = await this.client.auth.getSession();
    return data.session !== null;
  }

  async isAdmin(): Promise<boolean> {
    const { data } = await this.client.auth.getSession();
    return data.session?.user.app_metadata['role'] === 'admin';
  }
}
