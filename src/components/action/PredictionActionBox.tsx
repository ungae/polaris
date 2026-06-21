import React, { useState } from 'react';
import { GradientButton } from '../common/GradientButton';
import { Slider } from '../common/Slider';
import { Badge } from '../common/Badge';

interface PredictionActionBoxProps {
  questionId: string;
  userId: string;
  locked: boolean;
  onPredictionSubmitted: (prediction: "YES" | "NO", confidence: number) => void;
  onPredictionError?: () => void;
}

/**
 * Sticky panel where the user selects a prediction and confidence.
 */
export const PredictionActionBox = ({
  questionId, userId, locked, onPredictionSubmitted, onPredictionError,
}: PredictionActionBoxProps) => {
  const [prediction, setPrediction] = useState<"YES" | "NO" | null>(null);
  const [confidence, setConfidence] = useState(75);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async () => {
    if (!prediction) return;
    setSubmitting(true);
    try {
      const res = await fetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ questionId, userId, prediction, confidence }),
      });
      if (!res.ok) throw new Error('Failed to submit prediction');
      setSubmitted(true);
      onPredictionSubmitted(prediction, confidence);
    } catch (e) {
      console.error(e);
      onPredictionError?.();
    } finally {
      setSubmitting(false);
    }
  };

  if (locked) {
    return (
      <div style={{ padding:"20px", background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:"18px", textAlign:"center" }}>
        <Badge variant="locked">Locked</Badge>
        <p style={{ marginTop:"10px", fontSize:"13px", color:"#8b90a7" }}>예측 기간이 종료됐습니다.</p>
      </div>
    );
  }

  if (submitted) {
    return (
      <div style={{ padding:"28px", background:"rgba(34,197,94,0.08)", border:"1px solid rgba(34,197,94,0.25)", borderRadius:"18px", textAlign:"center" }}>
        <div style={{ fontSize:"36px", marginBottom:"10px" }}>🎯</div>
        <p style={{ color:"#86efac", fontWeight:600, marginBottom:"6px" }}>예측 완료!</p>
        <p style={{ color:"#8b90a7", fontSize:"13px" }}>
          {prediction === "YES" ? "YES" : "NO"} · 확신도 {confidence}%
        </p>
      </div>
    );
  }

  return (
    <aside style={{
      background:"rgba(255,255,255,0.04)",
      border:"1px solid rgba(255,255,255,0.08)",
      borderRadius:"18px",
      padding:"28px",
      display:"flex",
      flexDirection:"column",
      gap:"20px",
      backdropFilter:"blur(12px)",
    }}>
      <div>
        <h2 style={{ fontSize:"16px", fontWeight:700, color:"#e8eaf6", margin:"0 0 4px" }}>예측 잠금</h2>
        <p style={{ fontSize:"12px", color:"#8b90a7", margin:0 }}>정확한 예측으로 reputation을 쌓으세요.</p>
      </div>

      {/* YES / NO 버튼 */}
      <div style={{ display:"flex", gap:"12px" }}>
        {(["YES", "NO"] as const).map(opt => {
          const isSelected = prediction === opt;
          const accentColor = opt === "YES" ? "#a89fff" : "#53b4c7";
          return (
            <button
              key={opt}
              onClick={() => setPrediction(opt)}
              style={{
                flex:1, padding:"18px 0", borderRadius:"14px", fontSize:"18px", fontWeight:800,
                border: isSelected ? `2px solid ${accentColor}` : "2px solid rgba(255,255,255,0.08)",
                background: isSelected ? `${accentColor}1a` : "rgba(255,255,255,0.03)",
                color: isSelected ? accentColor : "#8b90a7",
                cursor:"pointer",
                transition:"all 0.15s",
                transform: isSelected ? "scale(1.03)" : "scale(1)",
              }}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {/* Confidence slider */}
      <div style={{ display:"flex", flexDirection:"column", gap:"8px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <span style={{ fontSize:"11px", fontWeight:700, letterSpacing:"1.5px", color:"#8b90a7", textTransform:"uppercase" }}>확신도</span>
          <span style={{
            fontSize:"13px", fontWeight:700, color:"#a89fff",
            background:"rgba(108,99,255,0.12)", border:"1px solid rgba(108,99,255,0.25)",
            padding:"2px 10px", borderRadius:"8px",
          }}>
            {confidence}%
          </span>
        </div>
        <Slider value={confidence} onChange={setConfidence} disabled={!prediction || submitting} />
      </div>

      <GradientButton onClick={handleSubmit} disabled={!prediction || submitting}>
        {submitting ? '제출 중...' : '예측 제출하기'}
      </GradientButton>
    </aside>
  );
};