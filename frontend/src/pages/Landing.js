import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Brain, Route, BookOpen, BarChart3, Users, ArrowRight, CheckCircle } from 'lucide-react';

const features = [
  { icon: Brain,    title: 'AI Skill Gap Analysis', desc: 'Instantly identify exactly which skills you\'re missing for your target role using our ML-powered engine.' },
  { icon: Route,    title: 'Personalized Roadmap',   desc: 'Get a structured Beginner → Intermediate → Advanced learning path tailored to your timeline.' },
  { icon: BookOpen, title: 'Hybrid Course Engine',   desc: 'Curated dataset + live YouTube/Udemy API results merged and ranked by skill match, rating and freshness.' },
  { icon: BarChart3,title: 'Quiz & Progress Tracking',desc: 'Test knowledge with AI-generated quizzes. Visualize performance with bar charts and progress dashboards.' },
  { icon: Users,    title: 'Student & Professional', desc: 'Separate flows — fundamentals for students, fast-track certifications for career-switching professionals.' },
  { icon: Zap,      title: 'Real-Time Dashboard',    desc: 'Track completed courses, ongoing learning, certifications, and next recommended steps all in one place.' },
];

const roles = ['Data Scientist','ML Engineer','Data Analyst','Data Engineer','Web Developer','Full Stack Developer','DevOps Engineer','AI Engineer'];

export default function Landing() {
  return (
    <div>
      {/* Hero */}
      <section style={{ maxWidth: 1100, margin: '0 auto', padding: '100px 24px 60px', textAlign: 'center' }}>
        <div className="fade-up" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.25)', borderRadius: 99, padding: '6px 18px', marginBottom: 28 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--success)', display: 'inline-block', animation: 'pulse-glow 2s infinite' }} />
          <span style={{ fontSize: '0.8rem', color: 'var(--accent-light)', fontFamily: 'var(--font-mono)' }}>AI-Powered · Free · No API key needed to start</span>
        </div>

        <h1 className="fade-up" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem,6vw,4.5rem)', fontWeight: 700, lineHeight: 1.1, marginBottom: 24, animationDelay: '0.1s' }}>
          Bridge the gap between<br />
          <span style={{ background: 'var(--gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>where you are</span>
          {' '}and your dream role
        </h1>

        <p className="fade-up" style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', maxWidth: 600, margin: '0 auto 40px', lineHeight: 1.7, animationDelay: '0.2s' }}>
          SkillBridge analyzes your current skills, identifies gaps, generates a personalized learning roadmap, finds the best courses, and tests your progress — all in one platform.
        </p>

        <div className="fade-up flex items-center gap-3" style={{ justifyContent: 'center', flexWrap: 'wrap', animationDelay: '0.3s' }}>
          <Link to="/signup" className="btn btn-primary btn-lg">
            Get Started Free <ArrowRight size={18} />
          </Link>
          <Link to="/login" className="btn btn-ghost btn-lg">Log in</Link>
        </div>

        {/* Role tags */}
        <div className="fade-up" style={{ marginTop: 56, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10, animationDelay: '0.4s' }}>
          {roles.map(r => (
            <span key={r} className="badge badge-accent" style={{ fontSize: '0.8rem' }}>{r}</span>
          ))}
        </div>
      </section>

      {/* Stats strip */}
      <section style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '32px 24px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 24, textAlign: 'center' }}>
          {[['50+','Curated Courses'],['8','Target Roles'],['Real-time','API Integration'],['Free','No credit card']].map(([val,lbl]) => (
            <div key={lbl}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, color: 'var(--accent-light)' }}>{val}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: 4 }}>{lbl}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={{ maxWidth: 1100, margin: '0 auto', padding: '80px 24px' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', fontWeight: 700, textAlign: 'center', marginBottom: 8 }}>Everything you need to level up</h2>
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: 48 }}>One platform, complete learning journey</p>
        <div className="grid-3">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon size={20} color="var(--accent-light)" />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: 6 }}>{title}</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6 }}>{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)', padding: '80px 24px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, textAlign: 'center', marginBottom: 48 }}>How it works</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {[
              ['01', 'Sign up & select your role', 'Choose Student or Professional. Tell us your target role, current skills, and learning timeline.'],
              ['02', 'AI analyzes your skill gaps', 'Our ML engine compares your skills against role requirements and generates a gap report with readiness percentage.'],
              ['03', 'Get your personalized roadmap', 'Receive a structured Beginner → Advanced learning path with recommended courses from our dataset + live APIs.'],
              ['04', 'Learn, quiz, and track progress', 'Take AI-generated quizzes, track course completion, and watch your dashboard update in real time.'],
            ].map(([num, title, desc]) => (
              <div key={num} className="card flex gap-4 items-center">
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, color: 'var(--accent-light)', minWidth: 50, opacity: 0.5 }}>{num}</div>
                <div>
                  <div style={{ fontWeight: 700, marginBottom: 4 }}>{title}</div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ textAlign: 'center', padding: '80px 24px' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', fontWeight: 700, marginBottom: 16 }}>Ready to bridge your skill gap?</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 32 }}>Join thousands learning smarter with AI-powered guidance.</p>
        <Link to="/signup" className="btn btn-primary btn-lg">Start for free <ArrowRight size={18} /></Link>
      </section>
    </div>
  );
}
