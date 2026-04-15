import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { mainAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Brain, BookOpen, Route, CheckCircle, Clock, AlertCircle, ArrowRight, Trophy } from 'lucide-react';

export default function Dashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    mainAPI.dashboard().then(r => setData(r.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <div style={{ textAlign:'center', padding:'100px', color:'var(--text-secondary)' }}>Loading dashboard...</div>;
  if (!data) return null;

  const { gap_analysis, overall_progress_pct, courses, roadmap, quiz_attempts, next_steps } = data;

  // Chart data for quiz scores
  const chartData = quiz_attempts.slice(0,8).reverse().map(a => ({
    skill: a.skill.length > 10 ? a.skill.slice(0,10)+'…' : a.skill,
    score: a.score,
  }));

  const stats = [
    { label:'Role Readiness', value:`${gap_analysis?.readiness_pct || 0}%`, icon:Brain, color:'var(--accent-light)' },
    { label:'Courses Completed', value:courses.completed, icon:CheckCircle, color:'var(--success)' },
    { label:'In Progress', value:courses.in_progress, icon:Clock, color:'var(--warning)' },
    { label:'Overall Progress', value:`${overall_progress_pct}%`, icon:Trophy, color:'#f59e0b' },
  ];

  return (
    <div style={{ maxWidth:1200, margin:'0 auto', padding:'32px 24px' }}>
      {/* Welcome */}
      <div className="fade-up" style={{ marginBottom:32 }}>
        <h1 style={{ fontFamily:'var(--font-display)', fontSize:'2rem', fontWeight:700 }}>
          Welcome back, {user?.name?.split(' ')[0]} 👋
        </h1>
        <p style={{ color:'var(--text-secondary)', marginTop:6 }}>
          Target: <span style={{ color:'var(--accent-light)', fontWeight:600 }}>{user?.target_role || 'Not set'}</span>
          {' · '}{user?.role === 'student' ? '🎓 Student' : '💼 Professional'}
        </p>
      </div>

      {/* Stats row */}
      <div className="grid-4 fade-up" style={{ marginBottom:28 }}>
        {stats.map(({ label, value, icon:Icon, color }) => (
          <div key={label} className="card" style={{ textAlign:'center' }}>
            <Icon size={22} color={color} style={{ marginBottom:8 }} />
            <div style={{ fontFamily:'var(--font-display)', fontSize:'2rem', fontWeight:700, color }}>{value}</div>
            <div style={{ fontSize:'0.8rem', color:'var(--text-muted)', marginTop:4 }}>{label}</div>
          </div>
        ))}
      </div>

      <div className="grid-2" style={{ marginBottom:28 }}>
        {/* Skill Gap summary */}
        <div className="card">
          <div style={{ fontWeight:700, marginBottom:16, display:'flex', alignItems:'center', gap:8 }}>
            <Brain size={18} color="var(--accent-light)" /> Skill Gap Overview
          </div>
          {gap_analysis?.gap_skills?.length > 0 ? (
            <>
              <div style={{ marginBottom:12 }}>
                <div style={{ display:'flex', justifyContent:'space-between', marginBottom:6 }}>
                  <span style={{ fontSize:'0.85rem', color:'var(--text-secondary)' }}>Role Readiness</span>
                  <span style={{ fontSize:'0.85rem', fontWeight:600, color:'var(--accent-light)' }}>{gap_analysis.readiness_pct}%</span>
                </div>
                <div className="progress-wrap"><div className="progress-fill" style={{ width:`${gap_analysis.readiness_pct}%` }} /></div>
              </div>
              <div style={{ marginBottom:8 }}>
                <span style={{ fontSize:'0.8rem', color:'var(--text-muted)' }}>Skills to acquire:</span>
              </div>
              <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
                {gap_analysis.gap_skills.slice(0,8).map(s => <span key={s} className="pill gap-pill">{s}</span>)}
                {gap_analysis.gap_skills.length > 8 && <span className="badge badge-accent">+{gap_analysis.gap_skills.length-8} more</span>}
              </div>
              <Link to="/analyze" className="btn btn-ghost btn-sm" style={{ marginTop:16, display:'inline-flex' }}>
                Full Analysis <ArrowRight size={14} />
              </Link>
            </>
          ) : (
            <div style={{ textAlign:'center', padding:'20px 0' }}>
              <p style={{ color:'var(--text-secondary)', marginBottom:12 }}>Run your skill gap analysis to get started</p>
              <Link to="/analyze" className="btn btn-primary btn-sm">Analyze Now</Link>
            </div>
          )}
        </div>

        {/* Next Steps */}
        <div className="card">
          <div style={{ fontWeight:700, marginBottom:16, display:'flex', alignItems:'center', gap:8 }}>
            <Route size={18} color="var(--warning)" /> Next Steps
          </div>
          {next_steps?.length > 0 ? (
            <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
              {next_steps.map((item, i) => (
                <div key={item.id} style={{ display:'flex', alignItems:'center', gap:12, padding:'12px', background:'var(--bg-card)', borderRadius:8, border:'1px solid var(--border)' }}>
                  <div style={{ width:28, height:28, borderRadius:'50%', background:'var(--gradient)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.8rem', fontWeight:700, color:'white', flexShrink:0 }}>{i+1}</div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontWeight:600, fontSize:'0.9rem' }}>{item.skill}</div>
                    <span className={`badge badge-${item.level==='beginner'?'success':item.level==='intermediate'?'warning':'danger'}`} style={{ marginTop:4 }}>{item.level}</span>
                  </div>
                  <span style={{ fontSize:'0.78rem', color:'var(--text-muted)' }}>Week {item.week_target}</span>
                </div>
              ))}
              <Link to="/roadmap" className="btn btn-ghost btn-sm" style={{ marginTop:8, display:'inline-flex' }}>View Full Roadmap <ArrowRight size={14} /></Link>
            </div>
          ) : (
            <div style={{ textAlign:'center', padding:'20px 0' }}>
              <p style={{ color:'var(--text-secondary)', marginBottom:12 }}>Your roadmap will appear after analysis</p>
              <Link to="/analyze" className="btn btn-primary btn-sm">Get Started</Link>
            </div>
          )}
        </div>
      </div>

      {/* Quiz performance chart */}
      {chartData.length > 0 && (
        <div className="card fade-up" style={{ marginBottom:28 }}>
          <div style={{ fontWeight:700, marginBottom:20, display:'flex', alignItems:'center', gap:8 }}>
            <Trophy size={18} color="var(--warning)" /> Quiz Performance
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={chartData} margin={{ top:5,right:10,left:-10,bottom:5 }}>
              <XAxis dataKey="skill" tick={{ fill:'var(--text-muted)', fontSize:12 }} />
              <YAxis domain={[0,100]} tick={{ fill:'var(--text-muted)', fontSize:12 }} />
              <Tooltip
                contentStyle={{ background:'var(--bg-secondary)', border:'1px solid var(--border)', borderRadius:8, color:'var(--text-primary)' }}
                formatter={(v) => [`${v}%`, 'Score']}
              />
              <Bar dataKey="score" radius={[6,6,0,0]}>
                {chartData.map((entry,i) => (
                  <Cell key={i} fill={entry.score>=70?'#10b981':entry.score>=50?'#f59e0b':'#ef4444'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Courses in progress */}
      {courses.in_progress_list?.length > 0 && (
        <div className="card fade-up">
          <div style={{ fontWeight:700, marginBottom:16, display:'flex', alignItems:'center', gap:8 }}>
            <BookOpen size={18} color="var(--accent-light)" /> Courses In Progress
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
            {courses.in_progress_list.map(p => (
              <div key={p.id} style={{ display:'flex', alignItems:'center', gap:14, padding:'12px', background:'var(--bg-card)', borderRadius:8, border:'1px solid var(--border)' }}>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:600, fontSize:'0.9rem' }}>{p.course?.title}</div>
                  <div style={{ marginTop:6 }}>
                    <div className="progress-wrap" style={{ height:5 }}>
                      <div className="progress-fill" style={{ width:`${p.progress_pct}%` }} />
                    </div>
                  </div>
                </div>
                <span style={{ fontSize:'0.85rem', fontWeight:600, color:'var(--accent-light)' }}>{p.progress_pct}%</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
