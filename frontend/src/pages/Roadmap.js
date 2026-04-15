import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { mainAPI } from '../utils/api';
import { CheckCircle, Clock, Circle, ArrowRight } from 'lucide-react';

const STATUS_ICON = {
  completed:   <CheckCircle size={18} color="var(--success)" />,
  in_progress: <Clock size={18} color="var(--warning)" />,
  pending:     <Circle size={18} color="var(--text-muted)" />,
};

const STATUS_COLOR = {
  completed:   'var(--success)',
  in_progress: 'var(--warning)',
  pending:     'var(--border)',
};

export default function Roadmap() {
  const navigate           = useNavigate();
  const [roadmap, setRoadmap] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    mainAPI.roadmap()
      .then(r => setRoadmap(r.data.roadmap || []))
      .finally(() => setLoading(false));
  }, []);

  const updateStatus = async (id, status) => {
    await mainAPI.updateRoadmap(id, { status });
    setRoadmap(prev => prev.map(r => r.id === id ? { ...r, status } : r));
  };

  const done      = roadmap.filter(r => r.status === 'completed').length;
  const inProg    = roadmap.filter(r => r.status === 'in_progress').length;
  const pct       = roadmap.length ? Math.round(done / roadmap.length * 100) : 0;

  const byLevel   = { beginner: [], intermediate: [], advanced: [] };
  roadmap.forEach(r => {
    const lvl = r.level in byLevel ? r.level : 'intermediate';
    byLevel[lvl].push(r);
  });

  const levelStyle = {
    beginner:     { color: 'var(--success)', emoji: '🟢', label: 'Beginner' },
    intermediate: { color: 'var(--warning)', emoji: '🟡', label: 'Intermediate' },
    advanced:     { color: 'var(--danger)',  emoji: '🔴', label: 'Advanced' },
  };

  if (loading) return (
    <div style={{ textAlign: 'center', padding: '100px', color: 'var(--text-secondary)' }}>
      Loading your roadmap...
    </div>
  );

  if (roadmap.length === 0) return (
    <div style={{ textAlign: 'center', padding: '80px 24px' }}>
      <div style={{ fontSize: '3rem', marginBottom: 16 }}>🗺️</div>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, marginBottom: 12 }}>No Roadmap Yet</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>Run the skill gap analysis to generate your personalized learning roadmap.</p>
      <button className="btn btn-primary" onClick={() => navigate('/analyze')}>
        Go to Analysis <ArrowRight size={16} />
      </button>
    </div>
  );

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '32px 24px' }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, marginBottom: 8 }}>
        Your Learning Roadmap
      </h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 28 }}>
        Track your progress skill by skill. Update each item as you learn.
      </p>

      {/* Stats row */}
      <div className="grid-4" style={{ marginBottom: 24 }}>
        {[
          ['Total Skills',  roadmap.length, 'var(--accent-light)'],
          ['Completed',     done,            'var(--success)'],
          ['In Progress',   inProg,          'var(--warning)'],
          ['Progress',      `${pct}%`,       'var(--accent-light)'],
        ].map(([label, value, color]) => (
          <div key={label} className="card" style={{ textAlign: 'center', padding: 16 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 700, color }}>{value}</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 4 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Overall progress */}
      <div className="card" style={{ marginBottom: 28 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
          <span style={{ fontWeight: 600 }}>Overall Progress</span>
          <span style={{ color: 'var(--accent-light)', fontWeight: 700 }}>{pct}%</span>
        </div>
        <div className="progress-wrap" style={{ height: 14 }}>
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', marginTop: 8 }}>
          {pct === 100 ? '🎉 Congratulations! Roadmap complete!' :
           pct >= 50   ? '💪 Great progress! Keep going.' :
           '🚀 Just getting started — every skill counts.'}
        </p>
      </div>

      {/* Levels */}
      {Object.entries(byLevel).map(([level, items]) => {
        if (items.length === 0) return null;
        const { color, emoji, label } = levelStyle[level];
        return (
          <div key={level} style={{ marginBottom: 36 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700, marginBottom: 14, color, display: 'flex', alignItems: 'center', gap: 8 }}>
              <span>{emoji}</span> {label} Level
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', fontWeight: 400, color: 'var(--text-muted)' }}>
                ({items.filter(i => i.status === 'completed').length}/{items.length} done)
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {items.map(item => (
                <div
                  key={item.id}
                  className="card"
                  style={{
                    display: 'flex', alignItems: 'center', gap: 16, padding: '14px 18px',
                    borderLeft: `4px solid ${STATUS_COLOR[item.status] || 'var(--border)'}`,
                    opacity: item.status === 'completed' ? 0.75 : 1,
                  }}
                >
                  {/* Status icon */}
                  <div style={{ flexShrink: 0 }}>{STATUS_ICON[item.status] || STATUS_ICON.pending}</div>

                  {/* Skill info */}
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.95rem', textDecoration: item.status === 'completed' ? 'line-through' : 'none', color: item.status === 'completed' ? 'var(--text-muted)' : 'var(--text-primary)' }}>
                      {item.skill}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 2 }}>
                      Step {item.order_idx} · Target: Week {item.week_target}
                    </div>
                  </div>

                  {/* Status dropdown */}
                  <select
                    className="select"
                    style={{ width: 'auto', padding: '6px 10px', fontSize: '0.82rem' }}
                    value={item.status}
                    onChange={e => updateStatus(item.id, e.target.value)}
                  >
                    <option value="pending">⏳ Pending</option>
                    <option value="in_progress">🔄 In Progress</option>
                    <option value="completed">✅ Completed</option>
                  </select>
                </div>
              ))}
            </div>
          </div>
        );
      })}

      <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
        <button className="btn btn-primary" onClick={() => navigate('/quiz')}>
          Test Knowledge <ArrowRight size={16} />
        </button>
        <button className="btn btn-ghost" onClick={() => navigate('/recommendations')}>
          Browse Courses
        </button>
      </div>
    </div>
  );
}
