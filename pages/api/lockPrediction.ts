// /api/lockPrediction – edge function to lock a question after its deadline
import type { NextApiRequest, NextApiResponse } from "next";
import supabase from "../../src/lib/supabase";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const { questionId } = req.body;
  if (!questionId) {
    return res.status(400).json({ error: "questionId required" });
  }

  try {
    // Ensure deadline passed (simple check, real logic might compare timestamps)
    const { data: q, error } = await supabase
      .from("questions")
      .select("deadline, locked")
      .eq("id", questionId)
      .single();
    if (error) throw error;
    if (q.locked) {
      return res.status(200).json({ locked: true, message: "Already locked" });
    }
    const now = new Date();
    if (new Date(q.deadline) > now) {
      return res.status(400).json({ error: "Deadline not reached" });
    }
    // Update locked flag
    const { data, error: updErr } = await supabase
      .from("questions")
      .update({ locked: true })
      .eq("id", questionId);
    if (updErr) throw updErr;
    return res.status(200).json({ locked: true, data });
  } catch (e: any) {
    console.error(e);
    return res.status(500).json({ error: e.message || "Server error" });
  }
}
