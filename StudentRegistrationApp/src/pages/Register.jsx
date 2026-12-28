
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Register() {
  const navigate = useNavigate();

  const [student, setStudent] = useState({
    name: '',
    email: '',
    phone: '',
    age: '',
    department: ''
  });

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const students = JSON.parse(
      localStorage.getItem('students') || '[]'
    );

    const newStudent = {
      ...student,
      id: Date.now(),
      status: 'Active'
    };

    students.push(newStudent);

    localStorage.setItem('students', JSON.stringify(students));

    alert('Student Registered Successfully!');

    navigate('/students');
  };

  return (
    <div className="register-page">

      {/* Page Heading */}
      <div className="register-heading">
        <h1>Register Student</h1>
      </div>

      {/* Registration Card */}
      <div className="register-card">

        <div className="register-card-heading">
          <div className="register-icon">📝</div>

          <div>
            <h2>Student Information</h2>
            <p>Please fill in all the required fields.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="register-form">

          <div className="register-form-grid">

            {/* Student Name */}
            <div className="register-field">
              <label htmlFor="name">Student Name</label>

              <input
                id="name"
                type="text"
                name="name"
                placeholder="Enter full name"
                value={student.name}
                onChange={handleChange}
                required
              />
            </div>

            {/* Email */}
            <div className="register-field">
              <label htmlFor="email">Email Address</label>

              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter email address"
                value={student.email}
                onChange={handleChange}
                required
              />
            </div>

            {/* Phone */}
            <div className="register-field">
              <label htmlFor="phone">Phone Number</label>

              <input
                id="phone"
                type="tel"
                name="phone"
                placeholder="Enter phone number"
                value={student.phone}
                onChange={handleChange}
                required
              />
            </div>

            {/* Age */}
            <div className="register-field">
              <label htmlFor="age">Age</label>

              <input
                id="age"
                type="number"
                name="age"
                placeholder="Enter age"
                value={student.age}
                onChange={handleChange}
                min="1"
                required
              />
            </div>

            {/* Department */}
            <div className="register-field full-width">
              <label htmlFor="department">Department</label>

              <select
                id="department"
                name="department"
                value={student.department}
                onChange={handleChange}
                required
              >
                <option value="">Select your department</option>

                <option value="Information Technology">
                  Information Technology
                </option>

                <option value="Computer Science">
                  Computer Science
                </option>

                <option value="Electronics">
                  Electronics
                </option>

                <option value="Mechanical">
                  Mechanical
                </option>
              </select>
            </div>

          </div>

          {/* Form Buttons */}
          <div className="register-form-footer">

            <p>
              <span>*</span> All fields are required.
            </p>

            <div className="register-buttons">

              <button
                type="button"
                className="register-cancel"
                onClick={() => navigate('/')}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="register-submit"
              >
                <span>＋</span> Register Student
              </button>

            </div>
          </div>

        </form>
      </div>
    </div>
  );
}

export default Register;
