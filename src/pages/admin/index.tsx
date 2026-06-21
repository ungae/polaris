import React from 'react';
import { supabase } from '../../lib/supabase';
import { useEffect, useState } from 'react';

/** Simple admin dashboard showing list of questions and lock status */
export default function AdminDashboard() {
  const [questions, setQuestions] = useState<any[]>([]);

  useEffect(() => {
    const fetch = async () => {
      const { data, error } = await supabase.from('questions').select('id, title, category, deadline, locked');
      if (error) console.error(error);
      else setQuestions(data);
    };
    fetch();
  }, []);

  const lockQuestion = async (id: string) => {
    const { data, error } = await supabase.from('questions').update({ locked: true }).eq('id', id);
    if (error) console.error(error);
    else setQuestions(prev => prev.map(q => q.id === id ? { ...q, locked: true } : q));
  };

  return (
    <main className="max-w-4xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
      <table className="w-full table-auto border-collapse">
        <thead>
          <tr className="bg-surface-container-low">
            <th className="p-2 text-left">Question</th>
            <th className="p-2 text-left">Category</th>
            <th className="p-2 text-left">Deadline</th>
            <th className="p-2 text-left">Locked</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {questions.map(q => (
            <tr key={q.id} className="border-t border-surface-variant/30">
              <td className="p-2">{q.title}</td>
              <td className="p-2">{q.category}</td>
              <td className="p-2">{new Date(q.deadline).toLocaleString()}</td>
              <td className="p-2">{q.locked ? 'Yes' : 'No'}</td>
              <td className="p-2 text-center">
                {!q.locked && (
                  <button
                    className="bg-primary text-on-primary px-3 py-1 rounded hover:bg-primary/80"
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
    </main>
  );
}
