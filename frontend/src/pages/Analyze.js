import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mainAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { Brain, ArrowRight } from 'lucide-react';

const ALL_SKILLS = [
  'Python','JavaScript','SQL','Machine Learning','Deep Learning','React','Node.js',
  'Docker','AWS','GCP','Statistics','Pandas','NumPy','scikit-learn','PyTorch',
  'TensorFlow','HTML/CSS','Git','Linux','Data Visualization','NLP','Kubernetes',
  'Airflow','Spark','dbt','Kafka','Java','C++','TypeScript','REST APIs',
  'MongoDB','PostgreSQL','Tableau','Power BI','Excel','Bash','Terraform',
];

const ROLES = [
  'Data Scientist','ML Engineer','Data Analyst','Data Engineer',
  'Web Developer','Full Stack Developer','DevOps Engineer',
  'AI Engineer','Backend Developer','Cybersecurity Analyst',
];

export default function Analyze() {
  const { user } = useAuth();
  const navigate  = useNavigate();
  const [targetRole, setTargetRole] = useState(user?.target_role || '');
  const [known, setKnown]           = useState(user?.skills?.map(s => s.skill) || []);
  const [result, setResult]         = useState(null);
  const [loading, setLoading]       = useState(false);
  const [error, setError]           = useState('');

  const toggle = (s) =>
    setKnown(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);

  const analyze = async () => {
    if (!targetRole) { setError('Please select a target role.'); return; }
    setLoading(true); setError('');
    try {
      const res = await mainAPI.analyze({ target_role: targetRole, known_skills: known });
      setResult(res.data);
    } catch (e) {
      setError(e.response?.data?.error || 'Analysis failed. Please try again.');
    } finally { setLoading(false); }
  };

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', padding: '32px 24px' }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, marginBottom: 8 }}>
        Skill Gap Analysis
      </h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 32 }}>
        Tell us what you know — we'll tell you what's missing.
      </p>

      <div className="card" style={{ marginBottom: 24 }}>
        <div className="form-group">
          <label className="form-label">Target Role</label>
          <select className="select" value={targetRole} onChange={e => setTargetRole(e.target.value)}>
            <option value="">Select your target role</option>
            {ROLES.map(r => <option key={r}>{r}</option>)}
          </select>
        </div>

        <div>
          <label className="form-label" style={{ display: 'block', marginBottom: 12 }}>
            Skills You Already Know ({known.length} selected)
          </label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
            {ALL_SKILLS.map(s => (
              <span
                key={s}
                className={`pill ${known.includes(s) ? 'selected' : ''}`}
                onClick={() => toggle(s)}
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        {error && (
          <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: 'var(--danger)', padding: '10px 14px', borderRadius: 8, marginBottom: 16, fontSize: '0.9rem' }}>
            {error}
          </div>
        )}

        <button className="btn btn-primary" style={{ marginTop: 8 }} onClick={analyze} disabled={loading}>
          {loading ? 'Analyzing...' : <><Brain size={16} /> Analyze My Gaps</>}
        </button>
      </div>

      {result && (
        <div className="fade-up">
          {/* Stats */}
          <div className="grid-3" style={{ marginBottom: 24 }}>
            {[
              ['Role Readiness', `${result.readiness_pct}%`, 'var(--accent-light)'],
              ['Skills You Have', result.known_skills.length, 'var(--success)'],
              ['Skills to Learn', result.gap_skills.length, 'var(--danger)'],
            ].map(([label, value, color]) => (
              <div key={label} className="card" style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', fontWeight: 700, color }}>{value}</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 4 }}>{label}</div>
              </div>
            ))}
          </div>

          {/* Readiness bar */}
          <div className="card" style={{ marginBottom: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ fontWeight: 600 }}>Role Readiness</span>
              <span style={{ color: 'var(--accent-light)', fontWeight: 700 }}>{result.readiness_pct}%</span>
            </div>
            <div className="progress-wrap" style={{ height: 12 }}>
              <div className="progress-fill" style={{ width: `${result.readiness_pct}%` }} />
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', marginTop: 8 }}>
              {result.readiness_pct >= 70 ? '🎉 You\'re nearly ready! Focus on advanced skills.' :
               result.readiness_pct >= 40 ? '👍 Good foundation. Keep building!' :
               '💪 Great starting point. Follow the roadmap step by step.'}
            </p>
          </div>

          <div className="grid-2" style={{ marginBottom: 24 }}>
            {/* Known skills */}
            <div className="card">
              <div style={{ fontWeight: 700, marginBottom: 12, color: 'var(--success)', display: 'flex', alignItems: 'center', gap: 8 }}>
                ✓ Skills You Have
              </div>
              {result.known_skills.length > 0 ? (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {result.known_skills.map(s => <span key={s} className="pill known-pill">{s}</span>)}
                </div>
              ) : (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No matching skills detected for this role.</p>
              )}
            </div>

            {/* Gap skills */}
            <div className="card">
              <div style={{ fontWeight: 700, marginBottom: 12, color: 'var(--danger)', display: 'flex', alignItems: 'center', gap: 8 }}>
                ✗ Skill Gaps Detected
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {result.required_gaps.map(s => (
                  <span key={s} className="pill gap-pill">{s}</span>
                ))}
                {result.advanced_gaps.map(s => (
                  <span key={s} className="badge badge-warning" style={{ cursor: 'default' }}>{s} (adv)</span>
                ))}
              </div>
            </div>
          </div>

          {/* Roadmap preview */}
          {result.roadmap?.length > 0 && (
            <div className="card" style={{ marginBottom: 24 }}>
              <div style={{ fontWeight: 700, marginBottom: 16 }}>📍 Your Learning Roadmap Preview</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {result.roadmap.slice(0, 5).map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '10px 14px', background: 'var(--bg-card)', borderRadius: 8, border: '1px solid var(--border)' }}>
                    <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: '0.8rem', flexShrink: 0 }}>{i + 1}</div>
                    <div style={{ flex: 1 }}>
                      <span style={{ fontWeight: 600 }}>{item.skill}</span>
                      <span className={`badge badge-${item.level === 'beginner' ? 'success' : item.level === 'intermediate' ? 'warning' : 'danger'}`} style={{ marginLeft: 8 }}>{item.level}</span>
                    </div>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Week {item.week}</span>
                  </div>
                ))}
                {result.roadmap.length > 5 && (
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textAlign: 'center', padding: '8px' }}>
                    +{result.roadmap.length - 5} more steps in your full roadmap
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Actions */}
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={() => navigate('/recommendations', { state: { gap_skills: result.gap_skills, target_role: targetRole } })}>
              Get Course Recommendations <ArrowRight size={16} />
            </button>
            <button className="btn btn-ghost" onClick={() => navigate('/roadmap')}>
              View Full Roadmap
            </button>
            <button className="btn btn-ghost" onClick={() => navigate('/quiz')}>
              Test My Knowledge
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
