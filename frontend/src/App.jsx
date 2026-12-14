
import React, { useState, useEffect } from "react";

import {
  getStudents,
  addStudents,
  updateStudents,
  deleteStudents
} from "./api";

function App() {
  const [students, setStudents] = useState([]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    batch: ""
  });

  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch students when page loads
  useEffect(() => {
    fetchStudents();
  }, []);

  // GET students
  const fetchStudents = async () => {
    try {
      setLoading(true);
      const data = await getStudents();
      setStudents(data);
    } catch (error) {
      console.error("Error fetching students:", error);
    } finally {
      setLoading(false);
    }
  };

  // Handle input changes
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Reset form
  const resetForm = () => {
    setForm({
      name: "",
      email: "",
      department: "",
      batch: ""
    });
    setEditId(null);
  };

  // CREATE and UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const studentData = {
        ...form,
        batch: Number(form.batch)
      };

      if (editId !== null) {
        await updateStudents(editId, studentData);
        alert("Student updated successfully!");
      } else {
        await addStudents(studentData);
        alert("Student added successfully!");
      }

      resetForm();
      await fetchStudents();

    } catch (error) {
      console.error("Save error:", error);
      alert(
        error.response?.data?.detail ||
        "Something went wrong!"
      );
    }
  };

  // EDIT student
  const handleEdit = (student) => {
    setEditId(student.id);

    setForm({
      name: student.name,
      email: student.email,
      department: student.department,
      batch: String(student.batch)
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // DELETE student
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      await deleteStudents(id);
      alert("Student deleted successfully!");
      await fetchStudents();
    } catch (error) {
      console.error("Delete error:", error);
      alert("Delete failed!");
    }
  };

  return (
    <div style={styles.container}>

      <h1 style={styles.heading}>
        Student Management System
      </h1>

      {/* Student Form */}
      <div style={styles.formContainer}>
        <h2>{editId !== null ? "Update Student" : "Add New Student"}</h2>

        <form onSubmit={handleSubmit}>

          <input
            style={styles.input}
            type="text"
            name="name"
            placeholder="Student Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            style={styles.input}
            type="email"
            name="email"
            placeholder="Student Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            style={styles.input}
            type="text"
            name="department"
            placeholder="Department"
            value={form.department}
            onChange={handleChange}
            required
          />

          <input
            style={styles.input}
            type="number"
            name="batch"
            placeholder="Batch"
            value={form.batch}
            onChange={handleChange}
            required
          />

          <button style={styles.submitButton} type="submit">
            {editId !== null ? "Update Student" : "Add Student"}
          </button>

          {editId !== null && (
            <button
              style={styles.cancelButton}
              type="button"
              onClick={resetForm}
            >
              Cancel
            </button>
          )}

        </form>
      </div>

      {/* Student Table */}
      <h2>Student List</h2>

      {loading ? (
        <p>Loading students...</p>
      ) : (
        <table style={styles.table}>

          <thead>
            <tr>
              <th style={styles.th}>ID</th>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Department</th>
              <th style={styles.th}>Batch</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {students.length === 0 ? (
              <tr>
                <td style={styles.td} colSpan="6">
                  No students found.
                </td>
              </tr>
            ) : (
              students.map((student) => (
                <tr key={student.id}>
                  <td style={styles.td}>{student.id}</td>
                  <td style={styles.td}>{student.name}</td>
                  <td style={styles.td}>{student.email}</td>
                  <td style={styles.td}>{student.department}</td>
                  <td style={styles.td}>{student.batch}</td>

                  <td style={styles.td}>
                    <button
                      style={styles.editButton}
                      onClick={() => handleEdit(student)}
                    >
                      Edit
                    </button>

                    <button
                      style={styles.deleteButton}
                      onClick={() => handleDelete(student.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>

        </table>
      )}

    </div>
  );
}

// Basic styling
const styles = {
  container: {
    maxWidth: "1100px",
    margin: "40px auto",
    padding: "20px",
    fontFamily: "Arial, sans-serif"
  },

  heading: {
    textAlign: "center",
    color: "#1e3a8a"
  },

  formContainer: {
    background: "#f1f5f9",
    padding: "25px",
    borderRadius: "10px",
    marginBottom: "30px"
  },

  input: {
    display: "block",
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    boxSizing: "border-box"
  },

  submitButton: {
    padding: "12px 20px",
    background: "#2563eb",
    color: "white",
    border: "none",
    cursor: "pointer",
    marginRight: "10px"
  },

  cancelButton: {
    padding: "12px 20px",
    cursor: "pointer"
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "20px"
  },

  th: {
    background: "#1e3a8a",
    color: "white",
    padding: "12px",
    border: "1px solid #ddd"
  },

  td: {
    padding: "12px",
    border: "1px solid #ddd",
    textAlign: "center"
  },

  editButton: {
    background: "#16a34a",
    color: "white",
    padding: "8px 12px",
    border: "none",
    cursor: "pointer",
    marginRight: "5px"
  },

  deleteButton: {
    background: "#dc2626",
    color: "white",
    padding: "8px 12px",
    border: "none",
    cursor: "pointer"
  }
};

export default App;
