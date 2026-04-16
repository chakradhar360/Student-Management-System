import React from 'react';

const deptColors = {
  'Computer Science': '#4f8ef7',
  'Electronics':      '#f7a14f',
  'Mechanical':       '#7ec87e',
  'Civil':            '#c87eb0',
  'Electrical':       '#f7d24f',
  'Chemical':         '#f76f6f',
  'Biotechnology':    '#4fd8c8',
};

const getGrade = (marks) => {
  if (marks >= 90) return { label: 'A+', color: '#c9a84c' };
  if (marks >= 80) return { label: 'A',  color: '#6bb56b' };
  if (marks >= 70) return { label: 'B',  color: '#4f8ef7' };
  if (marks >= 60) return { label: 'C',  color: '#f7a14f' };
  return { label: 'D', color: '#f76f6f' };
};

const StudentCard = ({ student, onDelete, isTop }) => {
  const grade = getGrade(Number(student.marks));
  const deptColor = deptColors[student.department] || '#4f8ef7';
  const initials = student.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

  return (
    <div className={`student-card ${isTop ? 'top-student' : ''}`}>
      {isTop && <div className="top-badge">🏆 Top Performer</div>}
      <div className="card-header-area">
        <div className="student-avatar" style={{ background: `linear-gradient(135deg, ${deptColor}33, ${deptColor}66)`, border: `2px solid ${deptColor}` }}>
          <span style={{ color: deptColor }}>{initials}</span>
        </div>
        <div className="card-title-area">
          <h5 className="student-name">{student.name}</h5>
          <span className="roll-number">{student.roll}</span>
        </div>
        <div className="grade-badge" style={{ color: grade.color, borderColor: grade.color }}>
          {grade.label}
        </div>
      </div>

      <div className="card-dept-row">
        <span className="dept-pill" style={{ background: `${deptColor}22`, color: deptColor }}>
          {student.department}
        </span>
      </div>

      <div className="marks-row">
        <span className="marks-label">Score</span>
        <div className="marks-bar-wrap">
          <div className="marks-bar-bg">
            <div
              className="marks-bar-fill"
              style={{ width: `${student.marks}%`, background: `linear-gradient(90deg, ${deptColor}99, ${deptColor})` }}
            />
          </div>
          <span className="marks-value">{student.marks}<span className="marks-max">/100</span></span>
        </div>
      </div>

      <button className="delete-btn" onClick={() => onDelete(student.id)}>
        × Remove
      </button>
    </div>
  );
};

export default StudentCard;
