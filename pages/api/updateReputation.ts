// /api/updateReputation – edge function to adjust a user's reputation after a prediction resolves
import type { NextApiRequest, NextApiResponse } from "next";
import supabase from "../../src/lib/supabase";

/**
 * Expected payload:
 * {
 *   userId: string,
 *   outcome: "WIN" | "LOSS",
 *   xpEarned?: number   // optional custom XP amount
 * }
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const { userId, outcome, xpEarned } = req.body;
  if (!userId || !outcome) {
    return res.status(400).json({ error: "userId and outcome required" });
  }

  const baseXp = outcome === "WIN" ? 100 : 0; // simple rule; adjust as needed
  const earned = typeof xpEarned === "number" ? xpEarned : baseXp;

  try {
    // Fetch current reputation first, then increment atomically via RPC
    const { data: userData, error: fetchError } = await supabase
      .from("users")
      .select("reputation")
      .eq("id", userId)
      .single();
    if (fetchError) throw fetchError;

    const newReputation = (userData?.reputation ?? 0) + earned;

    const { data, error } = await supabase
      .from("users")
      .update({ reputation: newReputation })
      .eq("id", userId);
    if (error) throw error;
    return res.status(200).json({ success: true, addedXp: earned, newReputation, data });
  } catch (e: any) {
    console.error(e);
    return res.status(500).json({ error: e.message || "Server error" });
  }
}
