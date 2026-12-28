
import { useState, useEffect } from 'react';

function Students() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const savedStudents = JSON.parse(
      localStorage.getItem('students') || '[]'
    );
    setStudents(savedStudents);
  }, []);

  const deleteStudent = (id) => {
    const updatedStudents = students.filter(
      (student) => student.id !== id
    );

    setStudents(updatedStudents);
    localStorage.setItem('students', JSON.stringify(updatedStudents));
  };

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-container">

      <div className="students-header">
        <div>
          <h1>Student Records</h1>
          <p className="page-subtitle">
            View and manage all registered students.
          </p>
        </div>

        <input
          type="text"
          placeholder="Search by name or email..."
          className="search-input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="student-table-container">
        <table className="student-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Age</th>
              <th>Department</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredStudents.length > 0 ? (
              filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.phone}</td>
                  <td>{student.age}</td>
                  <td>{student.department}</td>
                  <td>
                    <span className="student-status">
                      {student.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="delete-button"
                      onClick={() => deleteStudent(student.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="no-students">
                  No student records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="student-count">
        Total Records: {filteredStudents.length}
      </p>

    </div>
  );
}

export default Students;
