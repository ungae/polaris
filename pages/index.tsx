import { GetServerSideProps } from "next";
import Link from "next/link";
import supabase from "../src/lib/supabase";
import StarCharts from "../src/components/StarCharts";
import UserStreak from "../src/components/UserStreak";
import ProgressBar from "../src/components/ProgressBar";

type Question = {
  id: string;
  title: string;
  category: string;
  deadline: string;
  locked: boolean;
  yesCount: number;
  noCount: number;
  total: number;
};

type Props = { questions: Question[] };

const CATEGORY_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  "경제":    { bg: "rgba(99,102,241,0.15)",  text: "#a5b4fc", border: "rgba(99,102,241,0.35)" },
  "스포츠":  { bg: "rgba(34,197,94,0.12)",   text: "#86efac", border: "rgba(34,197,94,0.3)"  },
  "IT/테크": { bg: "rgba(6,182,212,0.12)",   text: "#67e8f9", border: "rgba(6,182,212,0.3)"  },
  "정치":    { bg: "rgba(239,68,68,0.12)",   text: "#fca5a5", border: "rgba(239,68,68,0.3)"  },
  "사회":    { bg: "rgba(245,158,11,0.12)",  text: "#fcd34d", border: "rgba(245,158,11,0.3)" },
};
const DEFAULT_COLOR = { bg: "rgba(255,255,255,0.07)", text: "#d4d4d8", border: "rgba(255,255,255,0.15)" };

function daysLeft(deadline: string): number {
  return Math.ceil((new Date(deadline).getTime() - Date.now()) / 86400000);
}

export default function Home({ questions }: Props) {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#0d0f18",
        color: "#e8eaf6",
        fontFamily: "'Inter', 'Pretendard', sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background glows */}
      <div style={{ position:"fixed", top:"-200px", left:"-200px", width:"600px", height:"600px", borderRadius:"50%", background:"radial-gradient(circle, rgba(108,99,255,0.12) 0%, transparent 70%)", pointerEvents:"none", zIndex:0 }} />
      <div style={{ position:"fixed", bottom:"-200px", right:"-200px", width:"500px", height:"500px", borderRadius:"50%", background:"radial-gradient(circle, rgba(83,180,199,0.1) 0%, transparent 70%)", pointerEvents:"none", zIndex:0 }} />

      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6" style={{ maxWidth:"900px", margin:"0 auto", padding:"60px 24px 80px", position:"relative", zIndex:1 }}>
        <section className="col-span-8">{/* Header */}
        <div style={{ textAlign:"center", marginBottom:"56px" }}>
          <div style={{ display:"inline-flex", alignItems:"center", gap:"8px", background:"rgba(108,99,255,0.15)", border:"1px solid rgba(108,99,255,0.35)", borderRadius:"100px", padding:"5px 18px", marginBottom:"20px" }}>
            <span style={{ fontSize:"11px", fontWeight:700, letterSpacing:"2.5px", textTransform:"uppercase", color:"#a89fff" }}>Prediction Market</span>
          </div>
          <h1 style={{ fontSize:"clamp(32px,5vw,52px)", fontWeight:800, margin:"0 0 12px", background:"linear-gradient(135deg, #fff 30%, #a89fff 100%)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", lineHeight:1.15 }}>
            Polaris
          </h1>
          <p style={{ color:"#8b90a7", fontSize:"15px", margin:0 }}>
            미래를 예측하고, 정확성으로 명성을 쌓으세요
          </p>
        </div>

        {/* Stats bar */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"14px", marginBottom:"40px" }}>
          {[
            { label:"진행 중인 질문", value: questions.filter(q=>!q.locked).length },
            { label:"전체 예측 수",   value: questions.reduce((a,q)=>a+q.total,0) },
            { label:"마감 임박",      value: questions.filter(q=>daysLeft(q.deadline)<=7).length },
          ].map(s => (
            <div key={s.label} style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:"16px", padding:"20px 16px", textAlign:"center", backdropFilter:"blur(10px)" }}>
              <div style={{ fontSize:"28px", fontWeight:700, background:"linear-gradient(135deg,#a89fff,#53b4c7)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>{s.value}</div>
              <div style={{ fontSize:"11px", color:"#8b90a7", marginTop:"4px", fontWeight:500 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Question cards */}
        <div style={{ display:"flex", flexDirection:"column", gap:"16px" }}>
          {questions.map((q, i) => {
            const color = CATEGORY_COLORS[q.category] ?? DEFAULT_COLOR;
            const days = daysLeft(q.deadline);
            const deadlineUrgent = days <= 7;
            return (
              <Link key={q.id} href={`/question/${q.id}`} style={{ textDecoration:"none", color:"inherit" }}>
                <div
                  style={{
                    background:"rgba(255,255,255,0.04)",
                    border:"1px solid rgba(255,255,255,0.08)",
                    borderRadius:"18px",
                    padding:"24px 28px",
                    backdropFilter:"blur(12px)",
                    cursor:"pointer",
                    transition:"transform 0.2s, box-shadow 0.2s",
                    animationDelay: `${i * 0.06}s`,
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLDivElement).style.transform = "translateY(-3px)";
                    (e.currentTarget as HTMLDivElement).style.boxShadow = "0 12px 40px rgba(108,99,255,0.15)";
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                    (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                  }}
                >
                  {/* Top row */}
                  <div style={{ display:"flex", alignItems:"center", gap:"10px", marginBottom:"14px", flexWrap:"wrap" }}>
                    <span style={{ background:color.bg, border:`1px solid ${color.border}`, color:color.text, fontSize:"11px", fontWeight:700, padding:"3px 12px", borderRadius:"100px", letterSpacing:"0.5px" }}>
                      {q.category}
                    </span>
                    {q.locked ? (
                      <span style={{ background:"rgba(239,68,68,0.12)", border:"1px solid rgba(239,68,68,0.28)", color:"#f87171", fontSize:"11px", fontWeight:600, padding:"3px 10px", borderRadius:"100px" }}>🔒 마감</span>
                    ) : (
                      <span style={{ color: deadlineUrgent ? "#f87171" : "#8b90a7", fontSize:"12px" }}>
                        {deadlineUrgent ? `⚡ ${days}일 남음` : `${days}일 후 마감`}
                      </span>
                    )}
                    <span style={{ marginLeft:"auto", color:"#8b90a7", fontSize:"12px" }}>
                      총 {q.total}표
                    </span>
                  </div>

                  {/* Title */}
                  <h2 style={{ margin:"0 0 18px", fontSize:"17px", fontWeight:600, lineHeight:1.5, color:"#e8eaf6" }}>
                    {q.title}
                  </h2>

                  {/* Vote bar */}
                  {q.total > 0 && (
                    <div>
                      <div style={{ width:"100%", height:"6px", background:"rgba(255,255,255,0.07)", borderRadius:"100px", overflow:"hidden", display:"flex", marginBottom:"8px" }}>
                        <div style={{ height:"100%", background:"linear-gradient(90deg,#a89fff,#7c6fee)", borderRadius:"100px", width:`${Math.round(q.yesCount/q.total*100)}%`, transition:"width 0.5s" }} />
                        <div style={{ height:"100%", background:"linear-gradient(90deg,#53b4c7,#3a9bb0)", borderRadius:"100px", flex:1 }} />
                      </div>
                      <div style={{ display:"flex", justifyContent:"space-between", fontSize:"12px" }}>
                        <span style={{ color:"#a89fff", fontWeight:600 }}>YES {Math.round(q.yesCount/q.total*100)}%</span>
                        <span style={{ color:"#53b4c7", fontWeight:600 }}>NO {Math.round(q.noCount/q.total*100)}%</span>
                      </div>
                    </div>
                  )}
                  {q.total === 0 && (
                    <div style={{ color:"#8b90a7", fontSize:"13px" }}>아직 예측이 없습니다. 첫 번째 예측자가 되어보세요!</div>
                  )}
                </div>
              </Link>
            );
          })}
        </div>

        {questions.length === 0 && (
          <div style={{ textAlign:"center", padding:"80px 0", color:"#8b90a7" }}>
            <div style={{ fontSize:"40px", marginBottom:"12px" }}>🌌</div>
            <p>아직 질문이 없습니다</p>
          </div>
        )}
      </section>
        <aside className="col-span-4">
          <StarCharts users={[]} />
          <UserStreak streak={0} />
          <ProgressBar percentage={0} />
        </aside>
      </div>
    </main>
  );
}

export const getServerSideProps: GetServerSideProps = async () => {
  const { data: questions, error } = await supabase
    .from("questions")
    .select("id, title, category, deadline, locked")
    .order("deadline", { ascending: true });

  if (error || !questions) return { props: { questions: [] } };

  const enriched = await Promise.all(
    questions.map(async (q) => {
      const { data: preds } = await supabase
        .from("predictions")
        .select("choice, count")
        .eq("question_id", q.id);

      const yesCount = preds?.find(p => p.choice === "YES")?.count ?? 0;
      const noCount  = preds?.find(p => p.choice === "NO")?.count  ?? 0;
      return { ...q, yesCount, noCount, total: yesCount + noCount };
    })
  );

  return { props: { questions: enriched } };
};
