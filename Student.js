import React, { useState, useEffect } from 'react';

function StudentsManager() {
  const [students, setStudents] = useState([]);
  const [newStudent, setNewStudent] = useState({ name: '', age: '', course: '' });
  const [updateData, setUpdateData] = useState({ id: '', name: '', course: '' });
  const [getId, setGetId] = useState('');
  const [studentById, setStudentById] = useState(null);

  const API_URL = '..............';

  // Fetch all students
  const fetchStudents = () => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setStudents(data));
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Insert new student
  const handleInsert = (e) => {
    e.preventDefault();
    const student = {
      name: newStudent.name,
      age: parseInt(newStudent.age),
      course: newStudent.course
    };
    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(student)
    }).then(() => {
      fetchStudents();
      setNewStudent({ name: '', age: '', course: '' });
    });
  };

  // Update student by ID
  const handleUpdate = () => {
    const updated = {
      name: updateData.name,
      course: updateData.course
    };
    fetch(`${API_URL}/${updateData.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated)
    }).then(() => {
      fetchStudents();
      setUpdateData({ id: '', name: '', course: '' });
    });
  };

  // Delete student by ID
  const handleDelete = (id) => {
    fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    }).then(() => {
      fetchStudents();
    });
  };

  // Get student by ID
  const handleGetById = () => {
    fetch(`${API_URL}/${getId}`)
      .then(res => res.json())
      .then(data => setStudentById(data));
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Students Manager</h1>

      {/* Display all students */}
      <section>
        <h2>All Students</h2>
        <ul>
          {students.map(s => (
            <li key={s.id}>
              {s.id} - {s.name} - {s.age} - {s.course}
              <button onClick={() => handleDelete(s.id)} style={{ marginLeft: '10px' }}>Delete</button>
            </li>
          ))}
        </ul>
      </section>

      {/* Insert new student */}
      <section>
        <h2>Add New Student</h2>
        <form onSubmit={handleInsert}>
          <input type="text" placeholder="Name" value={newStudent.name}
            onChange={e => setNewStudent({ ...newStudent, name: e.target.value })} required />
          <input type="number" placeholder="Age" value={newStudent.age}
            onChange={e => setNewStudent({ ...newStudent, age: e.target.value })} required />
          <input type="text" placeholder="Course" value={newStudent.course}
            onChange={e => setNewStudent({ ...newStudent, course: e.target.value })} required />
          <button type="submit">Add Student</button>
        </form>
      </section>

      {/* Update student */}
      <section>
        <h2>Update Student</h2>
        <input type="number" placeholder="ID" value={updateData.id}
          onChange={e => setUpdateData({ ...updateData, id: e.target.value })} />
        <input type="text" placeholder="New Name" value={updateData.name}
          onChange={e => setUpdateData({ ...updateData, name: e.target.value })} />
        <input type="text" placeholder="New Course" value={updateData.course}
          onChange={e => setUpdateData({ ...updateData, course: e.target.value })} />
        <button onClick={handleUpdate}>Update Student</button>
      </section>

      {/* Get student by ID */}
      <section>
        <h2>Get Student By ID</h2>
        <input type="number" placeholder="Enter ID" value={getId}
          onChange={e => setGetId(e.target.value)} />
        <button onClick={handleGetById}>Fetch Student</button>
        {studentById && (
          <div>
            <h4>Student Details</h4>
            <p>ID: {studentById.id}</p>
            <p>Name: {studentById.name}</p>
            <p>Age: {studentById.age}</p>
            <p>Course: {studentById.course}</p>
          </div>
        )}
      </section>
    </div>
  );
}

export default StudentsManager;
