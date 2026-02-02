import { createClient, SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Supabase est optionnel - le mode duel ne fonctionnera pas sans
export const supabase: SupabaseClient | null =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

export const isSupabaseConfigured = !!supabase;

export type GameRoom = {
  id: string;
  code: string;
  status: "waiting" | "playing" | "finished";
  current_question: number;
  players: Player[];
  created_at: string;
};

export type Player = {
  id: string;
  name: string;
  score: number;
  current_answer: number | null;
  answer_time: number | null;
};

export type GameState = {
  room: GameRoom | null;
  playerId: string | null;
  error: string | null;
};
