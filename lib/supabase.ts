import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

export const supabase = createClient(url, key, {
  auth: { persistSession: false },
});

export type ThreadCard = {
  id: string;
  section: SectionId;
  title: string;
  location: string;
  author: string;
  confirm_count: number;
  last_confirmed_at: string | null;
  created_at: string;
  answer_count: number;
  slug: string;
  source_name: string | null;
  source_url: string | null;
  checked_at: string | null;
};

export type Point = { id: string; thread_id: string; text: string; mentions: number; created_at: string };

export type Answer = {
  id: string;
  thread_id: string;
  author: string;
  body: string;
  is_starter: boolean;
  upvotes: number;
  created_at: string;
  pointIds: string[];
};

export type SectionId = "papers" | "fares" | "dev" | "create";
