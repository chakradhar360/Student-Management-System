import React, { useState, useEffect } from 'react';
import StudentCard from '../components/StudentCard';
import { getStudents, addStudent, deleteStudent, getStats, DEPARTMENTS } from '../utils/studentService';

const emptyForm = { name: '', roll: '', department: '', marks: '' };

const Students = () => {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [sortBy, setSortBy] = useState('name');
  const [showForm, setShowForm] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => { setStudents(getStudents()); }, []);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2800);
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.roll.trim()) e.roll = 'Roll number is required';
    else if (students.some(s => s.roll.toLowerCase() === form.roll.toLowerCase())) e.roll = 'Roll number already exists';
    if (!form.department) e.department = 'Select a department';
    const m = Number(form.marks);
    if (form.marks === '') e.marks = 'Marks are required';
    else if (isNaN(m) || m < 0 || m > 100) e.marks = 'Enter marks between 0–100';
    return e;
  };

  const handleAdd = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    const updated = addStudent({ ...form, marks: Number(form.marks) });
    setStudents(updated);
    setForm(emptyForm);
    setErrors({});
    setShowForm(false);
    showToast(`${form.name} added successfully!`);
  };

  const handleDelete = (id) => {
    const s = students.find(x => x.id === id);
    const updated = deleteStudent(id);
    setStudents(updated);
    showToast(`${s?.name} removed.`, 'danger');
  };

  const stats = getStats(students);

  const filtered = students
    .filter(s => {
      const q = search.toLowerCase();
      return s.name.toLowerCase().includes(q) || s.roll.toLowerCase().includes(q) || s.department.toLowerCase().includes(q);
    })
    .filter(s => deptFilter === 'All' || s.department === deptFilter)
    .sort((a, b) => {
      if (sortBy === 'marks') return b.marks - a.marks;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return a.roll.localeCompare(b.roll);
    });

  const allDepts = ['All', ...DEPARTMENTS];

  return (
    <div className="page-container">
      {toast && (
        <div className={`toast-msg toast-${toast.type}`}>{toast.msg}</div>
      )}

      <div className="page-header">
        <div>
          <h1 className="page-title">Students</h1>
          <p className="page-subtitle">{students.length} enrolled · Avg score {stats.average}</p>
        </div>
        <button className="cta-btn" onClick={() => setShowForm(v => !v)}>
          {showForm ? '✕ Cancel' : '+ Add Student'}
        </button>
      </div>

      {/* Add Form */}
      {showForm && (
        <div className="form-card">
          <h4 className="form-title">New Student Record</h4>
          <div className="form-grid">
            <div className="form-group">
              <label>Full Name</label>
              <input
                className={`sms-input ${errors.name ? 'input-error' : ''}`}
                placeholder="e.g. Aanya Sharma"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
              />
              {errors.name && <span className="err-msg">{errors.name}</span>}
            </div>
            <div className="form-group">
              <label>Roll Number</label>
              <input
                className={`sms-input ${errors.roll ? 'input-error' : ''}`}
                placeholder="e.g. CS2101"
                value={form.roll}
                onChange={e => setForm({ ...form, roll: e.target.value })}
              />
              {errors.roll && <span className="err-msg">{errors.roll}</span>}
            </div>
            <div className="form-group">
              <label>Department</label>
              <select
                className={`sms-input ${errors.department ? 'input-error' : ''}`}
                value={form.department}
                onChange={e => setForm({ ...form, department: e.target.value })}
              >
                <option value="">Select department…</option>
                {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
              </select>
              {errors.department && <span className="err-msg">{errors.department}</span>}
            </div>
            <div className="form-group">
              <label>Marks (0–100)</label>
              <input
                className={`sms-input ${errors.marks ? 'input-error' : ''}`}
                type="number" min="0" max="100"
                placeholder="e.g. 87"
                value={form.marks}
                onChange={e => setForm({ ...form, marks: e.target.value })}
              />
              {errors.marks && <span className="err-msg">{errors.marks}</span>}
            </div>
          </div>
          <button className="submit-btn" onClick={handleAdd}>Save Student</button>
        </div>
      )}

      {/* Filters */}
      <div className="filter-bar">
        <div className="search-wrap">
          <span className="search-icon">🔍</span>
          <input
            className="search-input"
            placeholder="Search by name, roll, or department…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="filter-controls">
          <select className="filter-select" value={deptFilter} onChange={e => setDeptFilter(e.target.value)}>
            {allDepts.map(d => <option key={d}>{d}</option>)}
          </select>
          <select className="filter-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
            <option value="name">Sort: Name</option>
            <option value="marks">Sort: Marks</option>
            <option value="roll">Sort: Roll</option>
          </select>
        </div>
      </div>

      {/* Results count */}
      <div className="results-info">
        Showing {filtered.length} of {students.length} students
        {search && <span> · matching "<strong>{search}</strong>"</span>}
      </div>

      {/* Cards Grid */}
      {filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <p>No students found. Try adjusting your search or filters.</p>
          <button className="cta-btn" onClick={() => { setSearch(''); setDeptFilter('All'); setShowForm(true); }}>
            + Add First Student
          </button>
        </div>
      ) : (
        <div className="cards-grid">
          {filtered.map(s => (
            <StudentCard
              key={s.id}
              student={s}
              onDelete={handleDelete}
              isTop={stats.top && stats.top.id === s.id}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Students;
