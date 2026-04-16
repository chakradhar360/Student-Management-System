const STORAGE_KEY = 'sms_students';

const defaultStudents = [
  { id: '1', name: 'Aanya Sharma', roll: 'CS2101', department: 'Computer Science', marks: 92 },
  { id: '2', name: 'Rohan Mehta', roll: 'EC2102', department: 'Electronics', marks: 85 },
  { id: '3', name: 'Priya Nair', roll: 'ME2103', department: 'Mechanical', marks: 78 },
  { id: '4', name: 'Vikram Patel', roll: 'CS2104', department: 'Computer Science', marks: 95 },
  { id: '5', name: 'Sneha Iyer', roll: 'CE2105', department: 'Civil', marks: 88 },
  { id: '6', name: 'Arjun Das', roll: 'EC2106', department: 'Electronics', marks: 74 },
];

export const getStudents = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultStudents));
      return defaultStudents;
    }
    return JSON.parse(data);
  } catch {
    return defaultStudents;
  }
};

export const saveStudents = (students) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
};

export const addStudent = (student) => {
  const students = getStudents();
  const newStudent = { ...student, id: Date.now().toString() };
  const updated = [...students, newStudent];
  saveStudents(updated);
  return updated;
};

export const deleteStudent = (id) => {
  const students = getStudents();
  const updated = students.filter(s => s.id !== id);
  saveStudents(updated);
  return updated;
};

export const getStats = (students) => {
  if (!students.length) return { total: 0, average: 0, top: null };
  const total = students.length;
  const average = (students.reduce((sum, s) => sum + Number(s.marks), 0) / total).toFixed(1);
  const top = students.reduce((best, s) => Number(s.marks) > Number(best.marks) ? s : best, students[0]);
  return { total, average, top };
};

export const DEPARTMENTS = [
  'Computer Science', 'Electronics', 'Mechanical', 'Civil', 'Electrical', 'Chemical', 'Biotechnology'
];
