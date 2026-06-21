import React, { useEffect, useState } from 'react';
import supabase from '../../src/lib/supabase';
import { useToast } from '../../src/components/common/Toast';

/** Simple admin dashboard showing list of questions and lock status */
export default function AdminDashboard() {
  const [questions, setQuestions] = useState<any[]>([]);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('');
  const [newDeadline, setNewDeadline] = useState('');
  const [newSummary, setNewSummary] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { show, ToastContainer } = useToast();

  const fetchQuestions = async () => {
    const { data, error } = await supabase
      .from('questions')
      .select('id, title, category, deadline, locked')
      .order('created_at', { ascending: false });
    if (error) console.error(error);
    else setQuestions(data ?? []);
  };

  useEffect(() => {
    fetchQuestions();
  }, []);

  const lockQuestion = async (id: string) => {
    const { error } = await supabase
      .from('questions')
      .update({ locked: true })
      .eq('id', id);
    if (error) {
      console.error(error);
      show('잠금 처리에 실패했습니다.', 'error');
    } else {
      setQuestions(prev => prev.map(q => q.id === id ? { ...q, locked: true } : q));
      show('질문이 잠금 처리되었습니다.', 'success');
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newCategory || !newDeadline) {
      show('필수 입력 항목을 채워주세요.', 'error');
      return;
    }

    setIsSubmitting(true);
    const { error } = await supabase
      .from('questions')
      .insert({
        title: newTitle,
        category: newCategory,
        deadline: new Date(newDeadline).toISOString(),
        ai_summary: newSummary,
      });

    setIsSubmitting(false);

    if (error) {
      console.error(error);
      show('질문 생성에 실패했습니다.', 'error');
    } else {
      show('새 질문이 생성되었습니다!', 'success');
      setNewTitle('');
      setNewCategory('');
      setNewDeadline('');
      setNewSummary('');
      fetchQuestions(); // 리스트 갱신
    }
  };

  return (
    <main className="max-w-4xl mx-auto p-8">
      <h1 className="text-2xl font-bold mb-6 text-white">Admin Dashboard</h1>

      {/* 질문 생성 폼 */}
      <section className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-8">
        <h2 className="text-lg font-semibold text-white mb-4">새 질문 생성</h2>
        <form onSubmit={handleCreate} className="flex flex-col gap-4">
          <div className="flex gap-4">
            <input
              type="text"
              placeholder="질문 제목 (예: 비트코인은 올해 안에 1억을 돌파할까?)"
              className="flex-1 bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 transition"
              value={newTitle}
              onChange={e => setNewTitle(e.target.value)}
            />
            <input
              type="text"
              placeholder="카테고리 (예: Crypto)"
              className="w-48 bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 transition"
              value={newCategory}
              onChange={e => setNewCategory(e.target.value)}
            />
          </div>
          <div className="flex gap-4">
            <input
              type="datetime-local"
              className="w-64 bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 transition"
              value={newDeadline}
              onChange={e => setNewDeadline(e.target.value)}
            />
            <input
              type="text"
              placeholder="AI 요약 정보 (옵션)"
              className="flex-1 bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 transition"
              value={newSummary}
              onChange={e => setNewSummary(e.target.value)}
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-primary hover:bg-primary/90 text-black font-bold px-8 py-3 rounded-xl transition disabled:opacity-50"
            >
              {isSubmitting ? '생성 중...' : '생성하기'}
            </button>
          </div>
        </form>
      </section>

      {questions.length === 0 ? (
        <p className="text-gray-400">No questions found.</p>
      ) : (
        <table className="w-full table-auto border-collapse text-sm">
          <thead>
            <tr className="bg-white/5 text-left">
              <th className="p-3 text-gray-400 font-semibold">Question</th>
              <th className="p-3 text-gray-400 font-semibold">Category</th>
              <th className="p-3 text-gray-400 font-semibold">Deadline</th>
              <th className="p-3 text-gray-400 font-semibold">Locked</th>
              <th className="p-3 text-gray-400 font-semibold text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {questions.map(q => (
              <tr key={q.id} className="border-t border-white/5 hover:bg-white/[0.02] transition">
                <td className="p-3 text-white max-w-xs truncate">{q.title}</td>
                <td className="p-3 text-gray-400">{q.category}</td>
                <td className="p-3 text-gray-400">{new Date(q.deadline).toLocaleString()}</td>
                <td className="p-3">
                  <span className={`px-2 py-0.5 rounded text-xs font-semibold ${q.locked ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'}`}>
                    {q.locked ? 'Locked' : 'Live'}
                  </span>
                </td>
                <td className="p-3 text-center">
                  {!q.locked && (
                    <button
                      className="bg-primary/20 text-primary border border-primary/30 px-3 py-1 rounded-lg text-xs font-semibold hover:bg-primary/30 transition"
                      onClick={() => lockQuestion(q.id)}
                    >
                      Lock
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <ToastContainer />
    </main>
  );
}
