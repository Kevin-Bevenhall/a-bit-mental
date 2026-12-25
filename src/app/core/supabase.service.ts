import { Service } from '@angular/core';
import { environment } from '@environments/environment';
import { Database } from '@shared/api/_database.types';
import { createClient } from '@supabase/supabase-js';

@Service()
export class SupabaseService {
  readonly client = createClient<Database>(environment.supabaseUrl, environment.supabaseKey);
}
