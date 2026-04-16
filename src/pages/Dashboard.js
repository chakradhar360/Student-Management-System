import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getStudents, getStats } from '../utils/studentService';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';

const DEPT_COLORS = ['#4f8ef7', '#f7a14f', '#7ec87e', '#c87eb0', '#f7d24f', '#f76f6f', '#4fd8c8'];

const Dashboard = () => {
  const [students, setStudents] = useState([]);
  const [stats, setStats] = useState({ total: 0, average: 0, top: null });

  useEffect(() => {
    const s = getStudents();
    setStudents(s);
    setStats(getStats(s));
  }, []);

  // Dept distribution for pie
  const deptData = students.reduce((acc, s) => {
    const existing = acc.find(d => d.name === s.department);
    if (existing) existing.value++;
    else acc.push({ name: s.department, value: 1 });
    return acc;
  }, []);

  // Marks distribution for bar
  const rangeData = [
    { range: '90–100', count: students.filter(s => s.marks >= 90).length },
    { range: '80–89',  count: students.filter(s => s.marks >= 80 && s.marks < 90).length },
    { range: '70–79',  count: students.filter(s => s.marks >= 70 && s.marks < 80).length },
    { range: '60–69',  count: students.filter(s => s.marks >= 60 && s.marks < 70).length },
    { range: 'Below 60', count: students.filter(s => s.marks < 60).length },
  ];

  // Top 5 students
  const top5 = [...students].sort((a, b) => b.marks - a.marks).slice(0, 5);

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Overview of academic performance</p>
        </div>
        <Link to="/students" className="cta-btn">Manage Students →</Link>
      </div>

      {/* Stat Cards */}
      <div className="stats-grid">
        <div className="stat-card stat-blue">
          <div className="stat-icon">👥</div>
          <div className="stat-body">
            <div className="stat-value">{stats.total}</div>
            <div className="stat-label">Total Students</div>
          </div>
        </div>
        <div className="stat-card stat-gold">
          <div className="stat-icon">📊</div>
          <div className="stat-body">
            <div className="stat-value">{stats.average}</div>
            <div className="stat-label">Average Marks</div>
          </div>
        </div>
        <div className="stat-card stat-green">
          <div className="stat-icon">🏆</div>
          <div className="stat-body">
            <div className="stat-value">{stats.top ? stats.top.marks : '—'}</div>
            <div className="stat-label">Highest Score</div>
          </div>
        </div>
        <div className="stat-card stat-purple">
          <div className="stat-icon">🎓</div>
          <div className="stat-body">
            <div className="stat-value">{stats.top ? stats.top.name.split(' ')[0] : '—'}</div>
            <div className="stat-label">Top Performer</div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="charts-row">
        <div className="chart-card">
          <h3 className="chart-title">Score Distribution</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={rangeData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e2d4a" />
              <XAxis dataKey="range" tick={{ fill: '#8ba0b8', fontSize: 11 }} />
              <YAxis tick={{ fill: '#8ba0b8', fontSize: 11 }} allowDecimals={false} />
              <Tooltip
                contentStyle={{ background: '#0d1b2e', border: '1px solid #c9a84c', borderRadius: 8, color: '#e8d5a3' }}
              />
              <Bar dataKey="count" fill="#c9a84c" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3 className="chart-title">Department Split</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={deptData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                {deptData.map((_, i) => (
                  <Cell key={i} fill={DEPT_COLORS[i % DEPT_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: '#0d1b2e', border: '1px solid #c9a84c', borderRadius: 8, color: '#e8d5a3' }} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: 11, color: '#8ba0b8' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top 5 Leaderboard */}
      <div className="leaderboard-card">
        <h3 className="chart-title">🏅 Leaderboard — Top 5</h3>
        <div className="leaderboard-list">
          {top5.map((s, i) => (
            <div key={s.id} className="lb-row">
              <span className={`lb-rank rank-${i + 1}`}>#{i + 1}</span>
              <div className="lb-info">
                <span className="lb-name">{s.name}</span>
                <span className="lb-dept">{s.department}</span>
              </div>
              <div className="lb-bar-wrap">
                <div className="lb-bar" style={{ width: `${s.marks}%` }} />
              </div>
              <span className="lb-score">{s.marks}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
