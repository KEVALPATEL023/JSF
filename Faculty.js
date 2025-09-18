import React, { useState, useEffect } from 'react';

function FacultiesManager() {
  const [faculties, setFaculties] = useState([]);
  const [newFaculty, setNewFaculty] = useState({ name: '', department: '', experience: '' });
  const [updateData, setUpdateData] = useState({ id: '', name: '', department: '' });
  const [getId, setGetId] = useState('');
  const [facultyById, setFacultyById] = useState(null);

  const API_URL = 'https://api.example.com/faculties'; // Replace with your actual API

  // Fetch all faculties
  const fetchFaculties = () => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setFaculties(data));
  };

  useEffect(() => {
    fetchFaculties();
  }, []);

  // Insert new faculty
  const handleInsert = (e) => {
    e.preventDefault();
    const faculty = {
      name: newFaculty.name,
      department: newFaculty.department,
      experience: parseInt(newFaculty.experience)
    };
    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(faculty)
    }).then(() => {
      fetchFaculties();
      setNewFaculty({ name: '', department: '', experience: '' });
    });
  };

  // Update faculty by ID
  const handleUpdate = () => {
    const updated = {
      name: updateData.name,
      department: updateData.department
    };
    fetch(`${API_URL}/${updateData.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated)
    }).then(() => {
      fetchFaculties();
      setUpdateData({ id: '', name: '', department: '' });
    });
  };

  // Delete faculty by ID
  const handleDelete = (id) => {
    fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    }).then(() => {
      fetchFaculties();
    });
  };

  // Get faculty by ID
  const handleGetById = () => {
    fetch(`${API_URL}/${getId}`)
      .then(res => res.json())
      .then(data => setFacultyById(data));
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Faculties Manager</h1>

      {/* Display all faculties */}
      <section>
        <h2>All Faculties</h2>
        <ul>
          {faculties.map(f => (
            <li key={f.id}>
              {f.id} - {f.name} - {f.department} - {f.experience} years
              <button onClick={() => handleDelete(f.id)} style={{ marginLeft: '10px' }}>Delete</button>
            </li>
          ))}
        </ul>
      </section>

      {/* Insert new faculty */}
      <section>
        <h2>Add New Faculty</h2>
        <form onSubmit={handleInsert}>
          <input type="text" placeholder="Name" value={newFaculty.name}
            onChange={e => setNewFaculty({ ...newFaculty, name: e.target.value })} required />
          <input type="text" placeholder="Department" value={newFaculty.department}
            onChange={e => setNewFaculty({ ...newFaculty, department: e.target.value })} required />
          <input type="number" placeholder="Experience" value={newFaculty.experience}
            onChange={e => setNewFaculty({ ...newFaculty, experience: e.target.value })} required />
          <button type="submit">Add Faculty</button>
        </form>
      </section>

      {/* Update faculty */}
      <section>
        <h2>Update Faculty</h2>
        <input type="number" placeholder="ID" value={updateData.id}
          onChange={e => setUpdateData({ ...updateData, id: e.target.value })} />
        <input type="text" placeholder="New Name" value={updateData.name}
          onChange={e => setUpdateData({ ...updateData, name: e.target.value })} />
        <input type="text" placeholder="New Department" value={updateData.department}
          onChange={e => setUpdateData({ ...updateData, department: e.target.value })} />
        <button onClick={handleUpdate}>Update Faculty</button>
      </section>

      {/* Get faculty by ID */}
      <section>
        <h2>Get Faculty By ID</h2>
        <input type="number" placeholder="Enter ID" value={getId}
          onChange={e => setGetId(e.target.value)} />
        <button onClick={handleGetById}>Fetch Faculty</button>
        {facultyById && (
          <div>
            <h4>Faculty Details</h4>
            <p>ID: {facultyById.id}</p>
            <p>Name: {facultyById.name}</p>
            <p>Department: {facultyById.department}</p>
            <p>Experience: {facultyById.experience} years</p>
          </div>
        )}
      </section>
    </div>
  );
}

export default FacultiesManager;
