
import React, { useState } from "react";
import "./App.css";

function App() {

  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [email, setEmail] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  // Add or Update Student
  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !department.trim() || !email.trim()) {
      alert("Please fill all fields");
      return;
    }

    if (editId !== null) {
      const updatedStudents = students.map((student) =>
        student.id === editId
          ? { ...student, name, department, email }
          : student
      );

      setStudents(updatedStudents);
      setEditId(null);

    } else {
      const newStudent = {
        id: Date.now(),
        name,
        department,
        email
      };

      setStudents([...students, newStudent]);
    }

    setName("");
    setDepartment("");
    setEmail("");
  }

  // Edit Student
  function handleEdit(student) {
    setName(student.name);
    setDepartment(student.department);
    setEmail(student.email);
    setEditId(student.id);
  }

  // Delete Student
  function handleDelete(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete?"
    );

    if (confirmDelete) {
      setStudents(
        students.filter((student) => student.id !== id)
      );

      if (editId === id) {
        setEditId(null);
        setName("");
        setDepartment("");
        setEmail("");
      }
    }
  }

  // Search Student
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">

      <h1>Student Management System</h1>

      <h2>Student Registration Form</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Enter Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button type="submit">
          {editId !== null ? "Update Student" : "Add Student"}
        </button>

        {editId !== null && (
          <button
            type="button"
            onClick={() => {
              setEditId(null);
              setName("");
              setDepartment("");
              setEmail("");
            }}
          >
            Cancel
          </button>
        )}

      </form>

      <h2>Student Details</h2>

      <input
        type="text"
        placeholder="Search by student name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table>

        <thead>
          <tr>
            <th>Name</th>
            <th>Department</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {filteredStudents.map((student) => (

            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.department}</td>
              <td>{student.email}</td>

              <td>
                <button onClick={() => handleEdit(student)}>
                  Edit
                </button>

                <button onClick={() => handleDelete(student.id)}>
                  Delete
                </button>
              </td>
            </tr>

          ))}

          {filteredStudents.length === 0 && (
            <tr>
              <td colSpan="4">No students found</td>
            </tr>
          )}

        </tbody>

      </table>

    </div>
  );
}

export default App;
