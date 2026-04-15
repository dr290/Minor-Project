import React, { useState, useEffect } from 'react';
import { mainAPI } from '../utils/api';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, Cell, CartesianGrid,
} from 'recharts';
import { Trophy, RotateCcw } from 'lucide-react';

const QUIZ_SKILLS = [
  'Python','SQL','Machine Learning','Deep Learning',
  'JavaScript','Docker','Statistics','React','Data Analysis',
];

export default function Quiz() {
  const [skill,     setSkill]     = useState('');
  const [questions, setQuestions] = useState([]);
  const [answers,   setAnswers]   = useState({});
  const [result,    setResult]    = useState(null);
  const [loading,   setLoading]   = useState(false);
  const [history,   setHistory]   = useState([]);
  const [phase,     setPhase]     = useState('select'); // select | quiz | result

  useEffect(() => {
    mainAPI.quizHistory().then(r => setHistory(r.data.attempts || []));
  }, []);

  const startQuiz = async () => {
    setLoading(true);
    try {
      const res = await mainAPI.getQuiz(skill);
      setQuestions(res.data.questions || []);
      setAnswers({});
      setResult(null);
      setPhase('quiz');
    } catch (e) {
      alert('Failed to load quiz. Please try again.');
    } finally { setLoading(false); }
  };

  const submitQuiz = async () => {
    const correct_answers = questions.map(q => q.answer);
    const user_answers    = questions.map((_, i) => answers[i] !== undefined ? answers[i] : -1);
    const res = await mainAPI.submitQuiz({ skill, answers: user_answers, correct_answers });
    setResult(res.data);
    setPhase('result');
    // Refresh history
    const h = await mainAPI.quizHistory();
    setHistory(h.data.attempts || []);
  };

  const reset = () => { setPhase('select'); setSkill(''); setQuestions([]); setAnswers({}); setResult(null); };

  // Bar chart data from history
  const chartData = [...history].reverse().slice(-8).map(a => ({
    skill:  a.skill.length > 12 ? a.skill.slice(0, 12) + '…' : a.skill,
    score:  a.score,
    fill:   a.score >= 70 ? '#10b981' : a.score >= 50 ? '#f59e0b' : '#ef4444',
  }));

  // ── SELECT PHASE ────────────────────────────────────────────
  if (phase === 'select') return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '32px 24px' }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, marginBottom: 8 }}>Knowledge Quiz</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 28 }}>
        Test your skills with AI-generated questions. See your score on the bar chart.
      </p>

      <div className="card" style={{ marginBottom: 28 }}>
        <div className="form-group">
          <label className="form-label">Select a Skill to Test</label>
          <select className="select" value={skill} onChange={e => setSkill(e.target.value)}>
            <option value="">Choose a skill...</option>
            {QUIZ_SKILLS.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <button className="btn btn-primary" onClick={startQuiz} disabled={!skill || loading}>
          {loading ? 'Generating questions...' : '🚀 Start Quiz'}
        </button>
      </div>

      {/* History table */}
      {history.length > 0 && (
        <div className="card" style={{ marginBottom: 24 }}>
          <div style={{ fontWeight: 700, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Trophy size={18} color="var(--warning)" /> Quiz History
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                  {['Skill', 'Score', 'Result', 'Date'].map(h => (
                    <th key={h} style={{ padding: '8px 14px', textAlign: 'left', color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.82rem' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {history.slice(0, 10).map(a => (
                  <tr key={a.id} style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '10px 14px', fontWeight: 500 }}>{a.skill}</td>
                    <td style={{ padding: '10px 14px' }}>
                      <span style={{ color: a.score >= 70 ? 'var(--success)' : a.score >= 50 ? 'var(--warning)' : 'var(--danger)', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
                        {a.score}%
                      </span>
                    </td>
                    <td style={{ padding: '10px 14px' }}>
                      <span className={`badge ${a.score >= 70 ? 'badge-success' : a.score >= 50 ? 'badge-warning' : 'badge-danger'}`}>
                        {a.correct_q}/{a.total_q} correct
                      </span>
                    </td>
                    <td style={{ padding: '10px 14px', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                      {new Date(a.attempted_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Bar chart */}
      {chartData.length > 0 && (
        <div className="card">
          <div style={{ fontWeight: 700, marginBottom: 20 }}>📊 Score Comparison (Bar Chart)</div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={chartData} margin={{ top: 5, right: 10, left: -15, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="skill" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
              <YAxis domain={[0, 100]} tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
              <Tooltip
                contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text-primary)' }}
                formatter={v => [`${v}%`, 'Score']}
                cursor={{ fill: 'rgba(99,102,241,0.08)' }}
              />
              <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                {chartData.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', gap: 16, marginTop: 14, fontSize: '0.8rem', color: 'var(--text-muted)', justifyContent: 'center' }}>
            <span><span style={{ color: '#10b981' }}>■</span> ≥70% Excellent</span>
            <span><span style={{ color: '#f59e0b' }}>■</span> 50–69% Good</span>
            <span><span style={{ color: '#ef4444' }}>■</span> &lt;50% Needs work</span>
          </div>
        </div>
      )}
    </div>
  );

  // ── QUIZ PHASE ──────────────────────────────────────────────
  if (phase === 'quiz') return (
    <div style={{ maxWidth: 700, margin: '0 auto', padding: '32px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 700 }}>{skill} Quiz</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: 4 }}>
            {Object.keys(answers).length} / {questions.length} answered
          </p>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={reset}><RotateCcw size={14} /> Exit</button>
      </div>

      {/* Progress bar */}
      <div className="progress-wrap" style={{ marginBottom: 24 }}>
        <div className="progress-fill" style={{ width: `${(Object.keys(answers).length / questions.length) * 100}%` }} />
      </div>

      {questions.map((q, i) => (
        <div key={i} className="card" style={{ marginBottom: 16 }}>
          <div style={{ fontWeight: 700, marginBottom: 16, lineHeight: 1.55, fontSize: '0.97rem' }}>
            <span style={{ color: 'var(--accent-light)', fontFamily: 'var(--font-mono)', marginRight: 8 }}>Q{i + 1}.</span>
            {q.q}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {q.options.map((opt, j) => (
              <div
                key={j}
                onClick={() => setAnswers(a => ({ ...a, [i]: j }))}
                style={{
                  padding: '11px 16px', borderRadius: 8, cursor: 'pointer',
                  border: `1px solid ${answers[i] === j ? 'var(--accent)' : 'var(--border)'}`,
                  background: answers[i] === j ? 'rgba(99,102,241,0.12)' : 'var(--bg-card)',
                  transition: 'var(--transition)',
                  fontWeight: answers[i] === j ? 600 : 400,
                  display: 'flex', alignItems: 'center', gap: 10,
                }}
              >
                <span style={{ width: 24, height: 24, borderRadius: '50%', background: answers[i] === j ? 'var(--accent)' : 'var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700, color: answers[i] === j ? 'white' : 'var(--text-muted)', flexShrink: 0 }}>
                  {String.fromCharCode(65 + j)}
                </span>
                {opt}
              </div>
            ))}
          </div>
        </div>
      ))}

      <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
        <button className="btn btn-ghost" onClick={reset}>← Exit</button>
        <button
          className="btn btn-primary"
          onClick={submitQuiz}
          disabled={Object.keys(answers).length < questions.length}
          style={{ flex: 1, justifyContent: 'center' }}
        >
          Submit Quiz ({Object.keys(answers).length}/{questions.length})
        </button>
      </div>
    </div>
  );

  // ── RESULT PHASE ────────────────────────────────────────────
  if (phase === 'result') return (
    <div style={{ maxWidth: 560, margin: '0 auto', padding: '60px 24px', textAlign: 'center' }}>
      <div className="card fade-up" style={{ padding: 40 }}>
        <div style={{ fontSize: '3rem', marginBottom: 12 }}>
          {result.score >= 70 ? '🎉' : result.score >= 50 ? '👍' : '💪'}
        </div>
        <div style={{
          fontFamily: 'var(--font-display)', fontSize: '4rem', fontWeight: 700,
          color: result.score >= 70 ? 'var(--success)' : result.score >= 50 ? 'var(--warning)' : 'var(--danger)',
          marginBottom: 8,
        }}>
          {result.score}%
        </div>
        <div style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: 6 }}>
          {result.correct} out of {result.total} correct
        </div>
        <div style={{ color: 'var(--text-secondary)', marginBottom: 28, fontSize: '0.95rem' }}>
          {result.score >= 70 ? 'Excellent! You have a strong grasp of this skill.' :
           result.score >= 50 ? 'Good effort! A bit more practice and you\'ll nail it.' :
           'Keep learning! Review the course material and try again.'}
        </div>

        {/* Score bar visual */}
        <div className="progress-wrap" style={{ height: 16, marginBottom: 28 }}>
          <div className="progress-fill" style={{ width: `${result.score}%` }} />
        </div>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn btn-primary" onClick={startQuiz}>Retry Quiz <RotateCcw size={14} /></button>
          <button className="btn btn-ghost" onClick={reset}>Try Another Skill</button>
        </div>
      </div>
    </div>
  );
}
