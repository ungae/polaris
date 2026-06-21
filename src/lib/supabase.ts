// Supabase client wrapper for Polaris
import { createClient, SupabaseClient } from "@supabase/supabase-js";

// These env vars should be defined in your .env.local file
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.warn("Supabase URL or anon key not set – API calls will fail.");
}

const supabase: SupabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

/** Fetch a single question with its metadata */
export async function fetchQuestion(questionId: string) {
  const { data, error } = await supabase
    .from("questions")
    .select("*, predictions(*), user_predictions(user_id, prediction, confidence)")
    .eq("id", questionId)
    .single();
  if (error) throw error;
  return data;
}

/** Submit or update a user's prediction */
export async function submitPrediction(
  questionId: string,
  userId: string,
  prediction: "YES" | "NO",
  confidence: number
) {
  const { data, error } = await supabase
    .from("user_predictions")
    .upsert({
      question_id: questionId,
      user_id: userId,
      prediction,
      confidence,
    })
    .eq("question_id", questionId)
    .eq("user_id", userId);
  if (error) throw error;
  return data;
}

/** Lock a question after deadline – called via edge function */
export async function lockQuestion(questionId: string) {
  const { data, error } = await supabase
    .from("questions")
    .update({ locked: true })
    .eq("id", questionId);
  if (error) throw error;
  return data;
}

/** Subscribe to realtime updates for a specific question */
export function subscribeToQuestion(questionId: string, callback: (payload: any) => void) {
  const channel = supabase.channel(`question-${questionId}`);
  channel
    .on(
      "postgres_changes",
      { event: "UPDATE", schema: "public", table: "questions", filter: `id=eq.${questionId}` },
      (payload) => callback(payload)
    )
    .subscribe();
  return () => supabase.removeChannel(channel);
}

export default supabase;
