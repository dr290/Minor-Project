import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../utils/api';
import { User, Save } from 'lucide-react';

const ROLES = ['Data Scientist','ML Engineer','Data Analyst','Data Engineer','Web Developer','Full Stack Developer','DevOps Engineer','AI Engineer','Backend Developer','Cybersecurity Analyst'];
const ALL_SKILLS = ['Python','JavaScript','SQL','Machine Learning','Deep Learning','React','Node.js','Docker','AWS','GCP','Statistics','Pandas','NumPy','scikit-learn','PyTorch','TensorFlow','HTML/CSS','Git','Linux','Data Visualization','NLP','Kubernetes','Airflow','Spark','dbt'];

export default function Profile() {
  const { user, setUser } = useAuth();
  const [form, setForm]   = useState({
    name:           user?.name || '',
    target_role:    user?.target_role || '',
    domain:         user?.domain || '',
    hours_per_week: user?.hours_per_week || 10,
    timeline_weeks: user?.timeline_weeks || 12,
    current_skills: user?.skills?.map(s => s.skill) || [],
    // student
    education_level: user?.education_level || '',
    year_of_study:   user?.year_of_study || '',
    branch:          user?.branch || '',
    goal:            user?.goal || '',
    // professional
    current_role:    user?.current_role || '',
    experience_years:user?.experience_years || '',
    career_goal:     user?.career_goal || '',
  });
  const [saved,   setSaved]   = useState(false);
  const [loading, setLoading] = useState(false);
  const [err,     setErr]     = useState('');

  const set  = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const toggleSkill = (s) => set('current_skills', form.current_skills.includes(s) ? form.current_skills.filter(x => x !== s) : [...form.current_skills, s]);

  const save = async () => {
    setLoading(true); setErr('');
    try {
      const res = await authAPI.update(form);
      setUser(prev => ({ ...prev, ...res.data.user }));
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (e) {
      setErr(e.response?.data?.error || 'Failed to save.');
    } finally { setLoading(false); }
  };

  return (
    <div style={{ maxWidth: 760, margin: '0 auto', padding: '32px 24px' }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, marginBottom: 28 }}>
        Profile Settings
      </h1>

      {/* Avatar card */}
      <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 24, padding: 24 }}>
        <div style={{ width: 68, height: 68, borderRadius: '50%', background: 'var(--gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.6rem', fontWeight: 700, color: 'white', flexShrink: 0 }}>
          {user?.name?.charAt(0)?.toUpperCase()}
        </div>
        <div>
          <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>{user?.name}</div>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 6 }}>{user?.email}</div>
          <span className={`badge ${user?.role === 'student' ? 'badge-accent' : 'badge-success'}`}>
            {user?.role === 'student' ? '🎓 Student' : '💼 Professional'}
          </span>
        </div>
      </div>

      {err && <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: 'var(--danger)', padding: '10px 14px', borderRadius: 8, marginBottom: 16, fontSize: '0.9rem' }}>{err}</div>}
      {saved && <div style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)', color: 'var(--success)', padding: '10px 14px', borderRadius: 8, marginBottom: 16, fontSize: '0.9rem' }}>✓ Profile saved successfully!</div>}

      {/* Basic info */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ fontWeight: 700, marginBottom: 18, fontSize: '1rem' }}>Basic Information</div>
        <div className="form-group"><label className="form-label">Display Name</label>
          <input className="input" value={form.name} onChange={e => set('name', e.target.value)} />
        </div>
        <div className="form-group"><label className="form-label">Target Role</label>
          <select className="select" value={form.target_role} onChange={e => set('target_role', e.target.value)}>
            <option value="">Select target role</option>
            {ROLES.map(r => <option key={r}>{r}</option>)}
          </select>
        </div>
        <div className="grid-2">
          <div className="form-group"><label className="form-label">Hours / Week</label>
            <input className="input" type="number" min="1" max="80" value={form.hours_per_week} onChange={e => set('hours_per_week', +e.target.value)} />
          </div>
          <div className="form-group"><label className="form-label">Timeline (weeks)</label>
            <input className="input" type="number" min="4" max="104" value={form.timeline_weeks} onChange={e => set('timeline_weeks', +e.target.value)} />
          </div>
        </div>
      </div>

      {/* Role-specific */}
      {user?.role === 'student' && (
        <div className="card" style={{ marginBottom: 20 }}>
          <div style={{ fontWeight: 700, marginBottom: 18 }}>🎓 Student Details</div>
          <div className="form-group"><label className="form-label">Education Level</label>
            <select className="select" value={form.education_level} onChange={e => set('education_level', e.target.value)}>
              <option value="">Select</option>
              {['High School','Undergraduate','Graduate','PhD'].map(l => <option key={l}>{l}</option>)}
            </select>
          </div>
          <div className="grid-2">
            <div className="form-group"><label className="form-label">Year of Study</label>
              <input className="input" placeholder="e.g. 2nd Year" value={form.year_of_study} onChange={e => set('year_of_study', e.target.value)} />
            </div>
            <div className="form-group"><label className="form-label">Branch / Stream</label>
              <input className="input" placeholder="e.g. Computer Science" value={form.branch} onChange={e => set('branch', e.target.value)} />
            </div>
          </div>
          <div className="form-group"><label className="form-label">Primary Goal</label>
            <select className="select" value={form.goal} onChange={e => set('goal', e.target.value)}>
              <option value="">Select</option>
              <option value="placement">Placement Preparation</option>
              <option value="higher_studies">Higher Studies</option>
              <option value="skill_dev">Skill Development</option>
            </select>
          </div>
        </div>
      )}

      {user?.role === 'professional' && (
        <div className="card" style={{ marginBottom: 20 }}>
          <div style={{ fontWeight: 700, marginBottom: 18 }}>💼 Professional Details</div>
          <div className="form-group"><label className="form-label">Current Job Role</label>
            <input className="input" placeholder="e.g. Software Engineer" value={form.current_role} onChange={e => set('current_role', e.target.value)} />
          </div>
          <div className="form-group"><label className="form-label">Years of Experience</label>
            <input className="input" type="number" min="0" value={form.experience_years} onChange={e => set('experience_years', +e.target.value)} />
          </div>
          <div className="form-group"><label className="form-label">Career Goal</label>
            <select className="select" value={form.career_goal} onChange={e => set('career_goal', e.target.value)}>
              <option value="">Select</option>
              <option value="switch">Switch Domain</option>
              <option value="promotion">Get Promotion</option>
              <option value="salary">Salary Growth</option>
              <option value="upskill">Upskilling</option>
            </select>
          </div>
        </div>
      )}

      {/* Current Skills */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div style={{ fontWeight: 700, marginBottom: 14 }}>My Skills ({form.current_skills.length} selected)</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {ALL_SKILLS.map(s => (
            <span key={s} className={`pill ${form.current_skills.includes(s) ? 'selected' : ''}`} onClick={() => toggleSkill(s)}>{s}</span>
          ))}
        </div>
      </div>

      <button className="btn btn-primary" onClick={save} disabled={loading} style={{ gap: 8 }}>
        <Save size={16} />
        {loading ? 'Saving...' : saved ? '✓ Saved!' : 'Save Changes'}
      </button>
    </div>
  );
}
