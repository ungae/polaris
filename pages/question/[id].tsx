import { GetServerSideProps } from "next";
import { useEffect, useState } from "react";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../../src/lib/authOptions";
import { HeroQuestion } from "../../src/components/hero/HeroQuestion";
import { PredictionStats } from "../../src/components/stats/PredictionStats";
import { AIOracleSummary } from "../../src/components/summary/AIOracleSummary";
import { LockedOverlay } from "../../src/components/overlay/LockedOverlay";
import { CommentSection } from "../../src/components/CommentSection";
import { PredictionActionBox } from "../../src/components/action/PredictionActionBox";
import { useToast } from "../../src/components/common/Toast";
import supabase from "../../src/lib/supabase";

type Stats = { total: number; yesPercent: number; noPercent: number };

type Props = {
  questionId: string;
  question: string;
  category: string;
  closeDate: string;
  stats: Stats;
  aiSummary: string;
  locked: boolean;
  userId: string | null;
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { id } = context.params as { id: string };
  const session = await getServerSession(context.req, context.res, authOptions);
  const userId = (session?.user as any)?.id ?? null;

  const { data, error } = await supabase
    .from("questions")
    .select("id, title, category, deadline, locked, ai_summary")
    .eq("id", id)
    .single();

  if (error || !data) return { notFound: true };

  const { data: preds } = await supabase
    .from("predictions")
    .select("choice, count")
    .eq("question_id", id);

  const yesCount = preds?.find(p => p.choice === "YES")?.count ?? 0;
  const noCount  = preds?.find(p => p.choice === "NO")?.count  ?? 0;
  const total = yesCount + noCount;
  const yesPercent = total ? Math.round((yesCount / total) * 100) : 0;
  const noPercent  = total ? 100 - yesPercent : 0;

  return {
    props: {
      questionId: data.id,
      question:   data.title,
      category:   data.category,
      closeDate:  new Date(data.deadline).toLocaleDateString("ko-KR"),
      stats:      { total, yesPercent, noPercent },
      aiSummary:  data.ai_summary || "",
      locked:     data.locked,
      userId,
    },
  };
};

export default function QuestionDetailPage({
  questionId, question, category, closeDate, stats: initialStats, aiSummary, locked, userId,
}: Props) {
  const [isLocked, setIsLocked] = useState(locked);
  const [stats, setStats] = useState<Stats>(initialStats);
  const [userConfidence, setUserConfidence] = useState(75);
  const { show, ToastContainer } = useToast();

  // ── Realtime: lock 상태 구독
  useEffect(() => {
    const lockCh = supabase
      .channel(`question-lock-${questionId}`)
      .on("postgres_changes", {
        event: "UPDATE", schema: "public", table: "questions",
        filter: `id=eq.${questionId}`,
      }, (payload) => {
        if (payload.new.locked) {
          setIsLocked(true);
          show("이 질문이 잠금 처리됐습니다.", "info");
        }
      })
      .subscribe();

    // ── Realtime: vote count 구독
    const voteCh = supabase
      .channel(`predictions-${questionId}`)
      .on("postgres_changes", {
        event: "*", schema: "public", table: "predictions",
        filter: `question_id=eq.${questionId}`,
      }, async () => {
        // 변경 감지 시 집계 데이터 다시 fetch
        const { data: preds } = await supabase
          .from("predictions")
          .select("choice, count")
          .eq("question_id", questionId);
        const yesCount = preds?.find(p => p.choice === "YES")?.count ?? 0;
        const noCount  = preds?.find(p => p.choice === "NO")?.count  ?? 0;
        const total = yesCount + noCount;
        setStats({
          total,
          yesPercent: total ? Math.round((yesCount / total) * 100) : 0,
          noPercent:  total ? 100 - Math.round((yesCount / total) * 100) : 0,
        });
      })
      .subscribe();

    return () => {
      supabase.removeChannel(lockCh);
      supabase.removeChannel(voteCh);
    };
  }, [questionId]);

  // ── Optimistic UI: 예측 제출 성공 시 리로드 없이 상태 갱신
  const handlePredictionSuccess = (prediction: "YES" | "NO", confidence: number) => {
    setUserConfidence(confidence);
    // Optimistic update
    setStats(prev => {
      const newTotal = prev.total + 1;
      const prevYes = Math.round(prev.total * prev.yesPercent / 100);
      const newYes = prevYes + (prediction === "YES" ? 1 : 0);
      const yesPercent = Math.round((newYes / newTotal) * 100);
      return { total: newTotal, yesPercent, noPercent: 100 - yesPercent };
    });
    show("예측이 제출됐습니다! 🎯", "success");
  };

  const handlePredictionError = () => {
    show("예측 제출에 실패했습니다. 다시 시도해주세요.", "error");
  };

  return (
    <main className="max-w-4xl mx-auto px-4 md:px-0 py-8">
      <HeroQuestion category={category} closeDate={closeDate} question={question} />
      <div className="mt-8 flex flex-col lg:flex-row gap-8">
        <div className="flex-1 flex flex-col gap-6">
          <PredictionStats
            total={stats.total}
            yesPercent={stats.yesPercent}
            noPercent={stats.noPercent}
            confidence={userConfidence}
          />
          <AIOracleSummary summary={aiSummary} />
        </div>
        <div className="lg:w-80 relative">
          {isLocked && <LockedOverlay unlockTime={closeDate} onPredictNow={() => setIsLocked(false)} />}
          <PredictionActionBox
            questionId={questionId}
            userId={userId ?? "anonymous"}
            locked={isLocked}
            onPredictionSubmitted={handlePredictionSuccess}
            onPredictionError={handlePredictionError}
          />
        </div>
      </div>
      <ToastContainer />
      <CommentSection questionId={questionId} />
    </main>
  );
}
