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

  const { questionId, userId, prediction, confidence } = req.body;
  if (!questionId || !userId || !prediction) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  // 2. Ensure the requesting user matches the target userId
  if ((session.user as any).id !== userId) {
    return res.status(403).json({ error: "Forbidden: Cannot predict on behalf of another user" });
  }

  try {
    const { data, error } = await adminSupabase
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
