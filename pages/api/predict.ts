// /api/predict – stores a user prediction for a question
import type { NextApiRequest, NextApiResponse } from "next";
import supabase from "../../src/lib/supabase";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const { questionId, userId, prediction, confidence } = req.body;
  if (!questionId || !userId || !prediction) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    const { data, error } = await supabase
      .from("user_predictions")
      .upsert({ question_id: questionId, user_id: userId, prediction, confidence })
      .eq("question_id", questionId)
      .eq("user_id", userId);
    if (error) throw error;
    return res.status(200).json({ success: true, data });
  } catch (e: any) {
    console.error(e);
    return res.status(500).json({ error: e.message || "Server error" });
  }
}
