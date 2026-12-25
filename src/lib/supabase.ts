import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

let client: SupabaseClient | null = null;

function getClient(): SupabaseClient {
  if (!client) {
    if (!supabaseUrl || !supabaseAnonKey) {
      throw new Error('CONFIG');
    }
    client = createClient(supabaseUrl, supabaseAnonKey);
  }
  return client;
}

export async function submitDemoRequest(values: {
  full_name: string;
  organization: string;
  email: string;
  phone: string;
  org_type: string;
  people_count: string;
  message: string;
}): Promise<void> {
  let error: { message: string } | null;
  try {
    const result = await getClient().from('demo_requests').insert(values);
    error = result.error;
  } catch {
    throw new Error(
      "La connexion à la base de données n'est pas encore configurée. Merci de nous contacter par WhatsApp pour réserver votre démonstration."
    );
  }
  if (error) {
    throw new Error(
      "Une erreur est survenue lors de l'envoi de votre demande. Merci de réessayer ou de nous contacter par WhatsApp."
    );
  }
}

export type Release = { id: string; version: string; title: string; notes: string; download_url: string | null; created_at: string };

export async function fetchReleases(): Promise<Release[]> {
  const { data, error } = await getClient()
    .from('releases')
    .select('id, version, title, notes, download_url, created_at')
    .order('created_at', { ascending: false })
    .limit(5);
  if (error) throw error;
  return data as Release[];
}
