import React, { useEffect, useState } from "react";

type ToastVariant = "success" | "error" | "info";

interface ToastProps {
  message: string;
  variant?: ToastVariant;
  duration?: number;
  onClose: () => void;
}

const VARIANTS = {
  success: { bg: "rgba(34,197,94,0.15)",  border: "rgba(34,197,94,0.35)",  icon: "✓", color: "#86efac" },
  error:   { bg: "rgba(239,68,68,0.15)",  border: "rgba(239,68,68,0.35)",  icon: "✕", color: "#fca5a5" },
  info:    { bg: "rgba(108,99,255,0.15)", border: "rgba(108,99,255,0.35)", icon: "ℹ", color: "#a89fff" },
};

export function Toast({ message, variant = "info", duration = 3000, onClose }: ToastProps) {
  const [visible, setVisible] = useState(false);
  const v = VARIANTS[variant];

  useEffect(() => {
    // mount animation
    requestAnimationFrame(() => setVisible(true));
    const t = setTimeout(() => {
      setVisible(false);
      setTimeout(onClose, 300);
    }, duration);
    return () => clearTimeout(t);
  }, [duration, onClose]);

  return (
    <div
      style={{
        position: "fixed",
        bottom: "28px",
        right: "28px",
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        gap: "12px",
        background: v.bg,
        border: `1px solid ${v.border}`,
        borderRadius: "14px",
        padding: "14px 20px",
        backdropFilter: "blur(16px)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
        color: "#e8eaf6",
        fontSize: "14px",
        fontWeight: 500,
        maxWidth: "360px",
        transition: "all 0.3s cubic-bezier(0.34,1.56,0.64,1)",
        transform: visible ? "translateY(0) scale(1)" : "translateY(16px) scale(0.95)",
        opacity: visible ? 1 : 0,
      }}
    >
      <span style={{ fontSize: "16px", color: v.color, flexShrink: 0 }}>{v.icon}</span>
      <span>{message}</span>
      <button
        onClick={() => { setVisible(false); setTimeout(onClose, 300); }}
        style={{ marginLeft: "8px", background: "none", border: "none", color: "#8b90a7", cursor: "pointer", fontSize: "16px", lineHeight: 1, padding: 0, flexShrink: 0 }}
        aria-label="닫기"
      >
        ×
      </button>
    </div>
  );
}

/** Hook to manage multiple toasts */
export function useToast() {
  const [toasts, setToasts] = useState<Array<{ id: string; message: string; variant: ToastVariant }>>([]);

  const show = (message: string, variant: ToastVariant = "info") => {
    const id = Math.random().toString(36).slice(2);
    setToasts(prev => [...prev, { id, message, variant }]);
  };

  const remove = (id: string) => setToasts(prev => prev.filter(t => t.id !== id));

  const ToastContainer = () => (
    <>
      {toasts.map(t => (
        <Toast key={t.id} message={t.message} variant={t.variant} onClose={() => remove(t.id)} />
      ))}
    </>
  );

  return { show, ToastContainer };
}
