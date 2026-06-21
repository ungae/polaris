import { signIn } from "next-auth/react";
import { useState } from "react";

export default function SignInPage() {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setLoading(true);
    await signIn("credentials", {
      name: name.trim(),
      callbackUrl: "/",
    });
  };

  return (
    <main className="min-h-screen bg-surface flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Logo / Title */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 border border-primary/30 mb-4">
            <svg
              className="w-7 h-7 text-primary"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 3v1m6.364 1.636-.707.707M21 12h-1M17.657 17.657l-.707-.707M12 21v-1m-4.95-1.636.707-.707M3 12h1m2.343-5.657.707.707"
              />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-primary mb-1">Polaris</h1>
          <p className="text-sm text-gray-400">예측 플랫폼에 오신 것을 환영합니다</p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col gap-4"
        >
          <div className="flex flex-col gap-1.5">
            <label htmlFor="name" className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
              닉네임
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="이름을 입력하세요"
              required
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 text-sm outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition"
            />
          </div>

          <button
            type="submit"
            disabled={loading || !name.trim()}
            className="w-full py-3 rounded-xl font-semibold text-sm transition-all
              bg-gradient-to-r from-[#d7baff] to-[#53b4c7] text-[#121411]
              hover:opacity-90 active:scale-95
              disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {loading ? "로그인 중..." : "게스트로 시작하기"}
          </button>
        </form>

        <p className="text-center text-xs text-gray-600 mt-4">
          별도 계정 없이 닉네임만으로 참여할 수 있습니다
        </p>
      </div>
    </main>
  );
}
