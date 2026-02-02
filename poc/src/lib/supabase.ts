import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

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
