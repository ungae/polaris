// /api/updateReputation – edge function to adjust a user's reputation after a prediction resolves
import type { NextApiRequest, NextApiResponse } from "next";
import { getServerSession } from "next-auth/next";
import { authOptions } from "./auth/[...nextauth]";
import { adminSupabase } from "../../src/lib/adminSupabase";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  // 1. Validate Session
  const session = await getServerSession(req, res, authOptions);
  if (!session?.user) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const { userId, outcome, xpEarned } = req.body;
  if (!userId || !outcome) {
    return res.status(400).json({ error: "userId and outcome required" });
  }

  // 2. Ensure the requesting user matches the target userId
  // (In a real system, calculating XP should be done via a secure server cron, but for now we secure the endpoint)
  if ((session.user as any).id !== userId) {
    return res.status(403).json({ error: "Forbidden: Cannot update reputation for another user" });
  }

  const baseXp = outcome === "WIN" ? 100 : 0;
  const earned = typeof xpEarned === "number" ? xpEarned : baseXp;

  try {
    const { data: userData, error: fetchError } = await adminSupabase
      .from("users")
      .select("reputation")
      .eq("id", userId)
      .single();
    if (fetchError) throw fetchError;

    const newReputation = (userData?.reputation ?? 0) + earned;

    const { data, error } = await adminSupabase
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
