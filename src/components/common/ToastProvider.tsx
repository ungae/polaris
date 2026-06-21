import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

type Toast = { id: number; message: string };

const ToastContext = createContext<{ addToast: (msg: string) => void } | undefined>(undefined);

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
};

export const ToastProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const addToast = useCallback((msg: string) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message: msg }]);
    // Auto‑remove after 3 s
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3000);
  }, []);

  // Expose a global helper for non‑React code (e.g., inside page file)
  useEffect(() => {
    (window as any).showToast = addToast;
    return () => { delete (window as any).showToast; };
  }, [addToast]);

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      {/* Toast container */}
      <div className="fixed bottom-4 right-4 flex flex-col space-y-2 z-50">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="bg-surface-container-high text-on-surface-high px-4 py-2 rounded shadow-lg animate-enter"
          >
            {t.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};
