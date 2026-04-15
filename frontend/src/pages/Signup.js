import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Zap, ArrowRight, ArrowLeft, GraduationCap, Briefcase } from 'lucide-react';

const ALL_SKILLS = ['Python','JavaScript','SQL','Machine Learning','Deep Learning','React','Node.js','Docker','AWS','GCP','Statistics','Pandas','NumPy','scikit-learn','PyTorch','TensorFlow','HTML/CSS','Git','Linux','Data Visualization','NLP','Kubernetes','Airflow','Spark','dbt'];
const ROLES = ['Data Scientist','ML Engineer','Data Analyst','Data Engineer','Web Developer','Full Stack Developer','DevOps Engineer','AI Engineer','Backend Developer','Cybersecurity Analyst'];
const DOMAINS = ['Data Science','Machine Learning','Web Development','Cloud Computing','DevOps','Cybersecurity','Data Engineering','Artificial Intelligence'];

export default function Signup() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [userType, setUserType] = useState('');
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name:'', email:'', password:'', role:'', target_role:'',
    domain:'', hours_per_week:10, timeline_weeks:12,
    current_skills:[],
    // student
    education_level:'', year_of_study:'', branch:'', goal:'',
    // professional
    current_role:'', experience_years:'', current_salary:'', target_salary:'', career_goal:'',
  });

  const set = (k,v) => setForm(f => ({...f,[k]:v}));
  const toggleSkill = (s) => set('current_skills', form.current_skills.includes(s) ? form.current_skills.filter(x=>x!==s) : [...form.current_skills, s]);

  const handleSubmit = async () => {
    setLoading(true); setErr('');
    try {
      const payload = { ...form, role: userType };
      await register(payload);
      navigate('/analyze');
    } catch(e) {
      setErr(e.response?.data?.error || 'Registration failed');
    } finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px' }}>
      <div className="glass" style={{ width: '100%', maxWidth: 560, padding: '40px' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ width: 48, height: 48, borderRadius: 14, background: 'var(--gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
            <Zap size={22} color="white" />
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 700 }}>
            {step === 1 ? 'Choose your path' : step === 2 ? 'Create your account' : step === 3 ? `${userType === 'student' ? 'Student' : 'Professional'} details` : 'Your current skills'}
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: 6, fontSize: '0.9rem' }}>Step {step} of 4</p>
        </div>

        {/* Progress */}
        <div className="progress-wrap" style={{ marginBottom: 32 }}>
          <div className="progress-fill" style={{ width: `${(step/4)*100}%` }} />
        </div>

        {err && <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: 'var(--danger)', padding: '12px 16px', borderRadius: 8, marginBottom: 20, fontSize: '0.9rem' }}>{err}</div>}

        {/* Step 1: Role type */}
        {step === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              { type: 'student', icon: GraduationCap, title: 'Student', desc: 'Learning fundamentals, placement prep, or higher studies' },
              { type: 'professional', icon: Briefcase, title: 'Professional', desc: 'Career switch, promotion, upskilling, or domain change' },
            ].map(({ type, icon: Icon, title, desc }) => (
              <div key={type} onClick={() => { setUserType(type); setStep(2); }} className="card" style={{
                cursor: 'pointer', display: 'flex', gap: 16, alignItems: 'center',
                border: `1px solid ${userType === type ? 'var(--accent)' : 'var(--border)'}`,
                background: userType === type ? 'rgba(99,102,241,0.08)' : 'var(--bg-card)',
              }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: 'rgba(99,102,241,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={22} color="var(--accent-light)" />
                </div>
                <div>
                  <div style={{ fontWeight: 700, marginBottom: 4 }}>{title}</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{desc}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Step 2: Common info */}
        {step === 2 && (
          <div>
            <div className="form-group"><label className="form-label">Full Name</label><input className="input" placeholder="John Doe" value={form.name} onChange={e=>set('name',e.target.value)} /></div>
            <div className="form-group"><label className="form-label">Email</label><input className="input" type="email" placeholder="you@email.com" value={form.email} onChange={e=>set('email',e.target.value)} /></div>
            <div className="form-group"><label className="form-label">Password</label><input className="input" type="password" placeholder="Min 6 characters" value={form.password} onChange={e=>set('password',e.target.value)} /></div>
            <div className="form-group"><label className="form-label">Target Role</label>
              <select className="select" value={form.target_role} onChange={e=>set('target_role',e.target.value)}>
                <option value="">Select target role</option>
                {ROLES.map(r=><option key={r}>{r}</option>)}
              </select>
            </div>
            <div className="form-group"><label className="form-label">Domain</label>
              <select className="select" value={form.domain} onChange={e=>set('domain',e.target.value)}>
                <option value="">Select domain</option>
                {DOMAINS.map(d=><option key={d}>{d}</option>)}
              </select>
            </div>
            <div className="grid-2">
              <div className="form-group"><label className="form-label">Hours/week</label><input className="input" type="number" min="1" max="80" value={form.hours_per_week} onChange={e=>set('hours_per_week',+e.target.value)} /></div>
              <div className="form-group"><label className="form-label">Timeline (weeks)</label><input className="input" type="number" min="4" max="104" value={form.timeline_weeks} onChange={e=>set('timeline_weeks',+e.target.value)} /></div>
            </div>
          </div>
        )}

        {/* Step 3: Role-specific */}
        {step === 3 && userType === 'student' && (
          <div>
            <div className="form-group"><label className="form-label">Education Level</label>
              <select className="select" value={form.education_level} onChange={e=>set('education_level',e.target.value)}>
                <option value="">Select</option>
                {['High School','Undergraduate','Graduate','PhD'].map(l=><option key={l}>{l}</option>)}
              </select>
            </div>
            <div className="form-group"><label className="form-label">Year of Study</label><input className="input" placeholder="e.g. 2nd Year" value={form.year_of_study} onChange={e=>set('year_of_study',e.target.value)} /></div>
            <div className="form-group"><label className="form-label">Branch / Stream</label><input className="input" placeholder="e.g. Computer Science" value={form.branch} onChange={e=>set('branch',e.target.value)} /></div>
            <div className="form-group"><label className="form-label">Primary Goal</label>
              <select className="select" value={form.goal} onChange={e=>set('goal',e.target.value)}>
                <option value="">Select goal</option>
                <option value="placement">Placement Preparation</option>
                <option value="higher_studies">Higher Studies</option>
                <option value="skill_dev">Skill Development</option>
              </select>
            </div>
          </div>
        )}

        {step === 3 && userType === 'professional' && (
          <div>
            <div className="form-group"><label className="form-label">Current Job Role</label><input className="input" placeholder="e.g. Software Engineer" value={form.current_role} onChange={e=>set('current_role',e.target.value)} /></div>
            <div className="form-group"><label className="form-label">Years of Experience</label><input className="input" type="number" min="0" max="50" value={form.experience_years} onChange={e=>set('experience_years',+e.target.value)} /></div>
            <div className="grid-2">
              <div className="form-group"><label className="form-label">Current Salary (optional)</label><input className="input" type="number" placeholder="₹ per annum" value={form.current_salary} onChange={e=>set('current_salary',+e.target.value)} /></div>
              <div className="form-group"><label className="form-label">Target Salary (optional)</label><input className="input" type="number" placeholder="₹ per annum" value={form.target_salary} onChange={e=>set('target_salary',+e.target.value)} /></div>
            </div>
            <div className="form-group"><label className="form-label">Career Goal</label>
              <select className="select" value={form.career_goal} onChange={e=>set('career_goal',e.target.value)}>
                <option value="">Select goal</option>
                <option value="switch">Switch Domain</option>
                <option value="promotion">Get Promotion</option>
                <option value="salary">Salary Growth</option>
                <option value="upskill">Upskilling</option>
              </select>
            </div>
          </div>
        )}

        {/* Step 4: Skills */}
        {step === 4 && (
          <div>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 16, fontSize: '0.9rem' }}>Select all skills you already know:</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {ALL_SKILLS.map(s => (
                <span key={s} className={`pill ${form.current_skills.includes(s) ? 'selected' : ''}`} onClick={() => toggleSkill(s)}>{s}</span>
              ))}
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: 12 }}>{form.current_skills.length} selected</p>
          </div>
        )}

        {/* Navigation */}
        <div style={{ display: 'flex', gap: 12, marginTop: 28 }}>
          {step > 1 && <button className="btn btn-ghost" onClick={() => setStep(s=>s-1)}><ArrowLeft size={16} /> Back</button>}
          <div style={{ flex: 1 }} />
          {step < 4 && step > 1 && (
            <button className="btn btn-primary" onClick={() => setStep(s=>s+1)} disabled={step===2 && (!form.name||!form.email||!form.password)}>
              Continue <ArrowRight size={16} />
            </button>
          )}
          {step === 4 && (
            <button className="btn btn-primary" onClick={handleSubmit} disabled={loading}>
              {loading ? 'Creating account...' : 'Get Started'} <ArrowRight size={16} />
            </button>
          )}
        </div>

        <p style={{ textAlign: 'center', marginTop: 24, color: 'var(--text-muted)', fontSize: '0.875rem' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--accent-light)' }}>Log in</Link>
        </p>
      </div>
    </div>
  );
}
