import React, { useState, useEffect } from 'react';
import { mainAPI } from '../utils/api';
import { useLocation } from 'react-router-dom';
import { RefreshCw, ExternalLink } from 'lucide-react';

export default function Recommendations() {
  const location              = useLocation();
  const [courses, setCourses] = useState([]);
  const [stats, setStats]     = useState({});
  const [loading, setLoading] = useState(false);
  const [filter, setFilter]   = useState('all');

  useEffect(() => {
    const state = location.state || {};
    fetchRecs(state.gap_skills, state.target_role);
  // eslint-disable-next-line
  }, []);

  const fetchRecs = async (gap_skills, target_role) => {
    setLoading(true);
    try {
      const res = await mainAPI.recommendations({ gap_skills: gap_skills || [], target_role: target_role || '' });
      setCourses(res.data.courses || []);
      setStats({ total: res.data.total, dataset: res.data.dataset_count, live: res.data.live_count });
    } catch (e) {
      console.error('Recommendations error:', e);
    } finally {
      setLoading(false);
    }
  };

  const filters = [
    { val: 'all',     label: 'All' },
    { val: 'dataset', label: '📦 From Dataset' },
    { val: 'live',    label: '🔴 Live Courses' },
    { val: 'free',    label: '🆓 Free Only' },
  ];

  const filtered = courses.filter(c => {
    if (filter === 'all')     return true;
    if (filter === 'free')    return c.is_free;
    return c.source_type === filter;
  });

  const diffColor = (d) => d === 'beginner' ? 'badge-success' : d === 'intermediate' ? 'badge-warning' : 'badge-danger';

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700 }}>Course Recommendations</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: 6 }}>
            Hybrid results — curated dataset + live APIs, ranked by skill relevance
          </p>
        </div>
        <button className="btn btn-ghost" onClick={() => fetchRecs()} disabled={loading}>
          <RefreshCw size={15} className={loading ? 'spin' : ''} /> Refresh
        </button>
      </div>

      {/* Stats */}
      <div className="grid-3" style={{ marginBottom: 24 }}>
        {[
          ['Total Courses', stats.total || 0, 'var(--accent-light)'],
          ['From Dataset',  stats.dataset || 0, '#22d3ee'],
          ['Live Results',  stats.live || 0,    '#fbbf24'],
        ].map(([label, value, color]) => (
          <div key={label} className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, color }}>{value}</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 4 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
        {filters.map(({ val, label }) => (
          <button
            key={val}
            className={`btn btn-sm ${filter === val ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setFilter(val)}
          >
            {label}
          </button>
        ))}
      </div>

      {loading && (
        <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-secondary)' }}>
          <div style={{ width: 36, height: 36, borderRadius: '50%', border: '3px solid var(--border)', borderTopColor: 'var(--accent)', animation: 'spin 0.8s linear infinite', margin: '0 auto 16px' }} />
          Fetching courses from dataset + live APIs...
        </div>
      )}

      {!loading && (
        <div className="grid-3">
          {filtered.map((course, i) => (
            <div key={i} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {/* Top row: source tag + free badge */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className={`badge ${course.source_type === 'dataset' ? 'badge-dataset' : 'badge-live'}`}>
                  {course.source_type === 'dataset' ? '📦 Dataset' : '🔴 Live'}
                </span>
                {course.is_free && <span className="badge badge-success">Free</span>}
              </div>

              {/* Thumbnail (YouTube live courses) */}
              {course.thumbnail && (
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  style={{ width: '100%', borderRadius: 8, aspectRatio: '16/9', objectFit: 'cover' }}
                  onError={e => { e.target.style.display = 'none'; }}
                />
              )}

              {/* Title + provider */}
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.92rem', lineHeight: 1.4, marginBottom: 4 }}>{course.title}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{course.provider}</div>
              </div>

              {/* Meta row */}
              <div style={{ display: 'flex', gap: 10, fontSize: '0.8rem', color: 'var(--text-secondary)', alignItems: 'center', flexWrap: 'wrap' }}>
                <span>⭐ {course.rating}</span>
                <span>🕐 {course.duration_hrs}h</span>
                {course.difficulty && <span className={`badge ${diffColor(course.difficulty)}`} style={{ fontSize: '0.7rem' }}>{course.difficulty}</span>}
              </div>

              {/* Skill tags */}
              {course.skills?.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                  {course.skills.slice(0, 3).map(s => (
                    <span key={s} className="pill" style={{ fontSize: '0.72rem', padding: '3px 8px' }}>{s}</span>
                  ))}
                </div>
              )}

              {/* Relevance bar */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Relevance score</span>
                  <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent-light)' }}>
                    {Math.round((course.rank_score || 0) * 100)}%
                  </span>
                </div>
                <div className="progress-wrap" style={{ height: 4 }}>
                  <div className="progress-fill" style={{ width: `${Math.round((course.rank_score || 0) * 100)}%` }} />
                </div>
              </div>

              {/* CTA */}
              <a
                href={course.url}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary btn-sm"
                style={{ justifyContent: 'center', marginTop: 'auto' }}
              >
                {course.source_type === 'live' && course.provider === 'YouTube' ? '▶ Watch on YouTube' : '📖 Open Course'}
                <ExternalLink size={13} />
              </a>
            </div>
          ))}
        </div>
      )}

      {!loading && filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-secondary)' }}>
          <p style={{ marginBottom: 16 }}>No courses found for this filter.</p>
          <button className="btn btn-primary" onClick={() => fetchRecs()}>Load All Courses</button>
        </div>
      )}
    </div>
  );
}
