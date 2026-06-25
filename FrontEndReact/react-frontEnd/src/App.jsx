import { useEffect, useState } from "react";

const API = "http://localhost:8000";

export default function App() {
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);

  // CREATE STUDENT
  const [studentForm, setStudentForm] = useState({
    firstName: "",
    surname: "",
    course: ""
  });

  // CREATE SUBJECT
  const [subjectForm, setSubjectForm] = useState({
    studentId: "",
    name: "",
    credits: ""
  });

  // EDIT STUDENT
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({
    firstName: "",
    surname: "",
    course: ""
  });

  // SEARCH
  const [search, setSearch] = useState({
    name: "",
    course: ""
  });

  // SORT
  const [sort, setSort] = useState({ key: "", dir: "asc" });

  // FETCH
  const fetchStudents = async () => {
    const res = await fetch(`${API}/students`);
    setStudents(await res.json());
  };

  const fetchSubjects = async () => {
    const res = await fetch(`${API}/subjects`);
    setSubjects(await res.json());
  };

  useEffect(() => {
    fetchStudents();
    fetchSubjects();
  }, []);

  // ================= CREATE =================
  const createStudent = async () => {
    await fetch(`${API}/students`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(studentForm)
    });

    setStudentForm({ firstName: "", surname: "", course: "" });
    fetchStudents();
  };

  const createSubject = async () => {
    await fetch(`${API}/subjects`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(subjectForm)
    });

    setSubjectForm({ studentId: "", name: "", credits: "" });
    fetchSubjects();
    fetchStudents();
  };

  // ================= DELETE =================
  const deleteStudent = async (id) => {
    await fetch(`${API}/students/${id}`, { method: "DELETE" });
    fetchStudents();
  };

  const deleteSubject = async (id) => {
    await fetch(`${API}/subjects/${id}`, { method: "DELETE" });
    fetchSubjects();
    fetchStudents();
  };

  // ================= EDIT =================
  const startEdit = (s) => {
    setEditId(s._id);
    setEditForm({
      firstName: s.firstName,
      surname: s.surname,
      course: s.course
    });
  };

  const updateStudent = async () => {
    await fetch(`${API}/students/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editForm)
    });

    setEditId(null);
    fetchStudents();
  };

  // ================= SORT =================
  const sortBy = (key) => {
    setSort((prev) => ({
      key,
      dir: prev.key === key && prev.dir === "asc" ? "desc" : "asc"
    }));
  };

  const sortedStudents = [...students].sort((a, b) => {
    if (!sort.key) return 0;

    let aVal = a[sort.key];
    let bVal = b[sort.key];

    if (sort.key === "course") {
      aVal = Number(aVal);
      bVal = Number(bVal);
    }

    if (aVal < bVal) return sort.dir === "asc" ? -1 : 1;
    if (aVal > bVal) return sort.dir === "asc" ? 1 : -1;
    return 0;
  });

  // ================= SEARCH =================
  const filteredStudents = sortedStudents.filter((s) => {
    const nameMatch =
      s.firstName.toLowerCase().includes(search.name.toLowerCase()) ||
      s.surname.toLowerCase().includes(search.name.toLowerCase());

    const courseMatch = search.course
      ? String(s.course).includes(search.course)
      : true;

    return nameMatch && courseMatch;
  });

  return (
    <div>
      <h1>Student System</h1>

      {/* ================= CREATE STUDENT ================= */}
      <h2>Create Student</h2>

      <input
        placeholder="First Name"
        value={studentForm.firstName}
        onChange={(e) =>
          setStudentForm({ ...studentForm, firstName: e.target.value })
        }
      />
      <br />

      <input
        placeholder="Surname"
        value={studentForm.surname}
        onChange={(e) =>
          setStudentForm({ ...studentForm, surname: e.target.value })
        }
      />
      <br />

      <input
        placeholder="Course"
        value={studentForm.course}
        onChange={(e) =>
          setStudentForm({ ...studentForm, course: e.target.value })
        }
      />
      <br />

      <button onClick={createStudent}>Create Student</button>

      <hr />

      {/* ================= CREATE SUBJECT ================= */}
      <h2>Create Subject</h2>

      <input
        placeholder="Student ID"
        value={subjectForm.studentId}
        onChange={(e) =>
          setSubjectForm({ ...subjectForm, studentId: e.target.value })
        }
      />
      <br />

      <input
        placeholder="Subject Name"
        value={subjectForm.name}
        onChange={(e) =>
          setSubjectForm({ ...subjectForm, name: e.target.value })
        }
      />
      <br />

      <input
        placeholder="Credits"
        value={subjectForm.credits}
        onChange={(e) =>
          setSubjectForm({ ...subjectForm, credits: e.target.value })
        }
      />
      <br />

      <button onClick={createSubject}>Create Subject</button>

      <hr />

      {/* ================= SEARCH ================= */}
      <h2>Search</h2>

      <input
        placeholder="Name / Surname"
        value={search.name}
        onChange={(e) =>
          setSearch({ ...search, name: e.target.value })
        }
      />

      <input
        placeholder="Course"
        value={search.course}
        onChange={(e) =>
          setSearch({ ...search, course: e.target.value })
        }
      />

      <hr />

      {/* ================= SORT ================= */}
      <div>
        <button onClick={() => sortBy("firstName")}>Sort Name</button>
        <button onClick={() => sortBy("surname")}>Sort Surname</button>
        <button onClick={() => sortBy("course")}>Sort Course</button>
      </div>

      <hr />

      {/* ================= EDIT ================= */}
      {editId && (
        <div>
          <h2>Edit Student</h2>

          <input
            value={editForm.firstName}
            onChange={(e) =>
              setEditForm({ ...editForm, firstName: e.target.value })
            }
          />
          <br />

          <input
            value={editForm.surname}
            onChange={(e) =>
              setEditForm({ ...editForm, surname: e.target.value })
            }
          />
          <br />

          <input
            value={editForm.course}
            onChange={(e) =>
              setEditForm({ ...editForm, course: e.target.value })
            }
          />
          <br />

          <button onClick={updateStudent}>Update</button>
        </div>
      )}

      <hr />

      {/* ================= STUDENTS TABLE ================= */}
      <h2>Students</h2>

      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Surname</th>
            <th>Course</th>
            <th>Subjects</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredStudents.map((s) => (
            <tr key={s._id}>
              <td>{s._id}</td>
              <td>{s.firstName}</td>
              <td>{s.surname}</td>
              <td>{s.course}</td>

              <td>
                {s.subjects?.length ? (
                  <ul>
                    {s.subjects.map((sub) => (
                      <li key={sub._id}>
                        {sub.name} ({sub.credits})
                      </li>
                    ))}
                  </ul>
                ) : (
                  "No subjects"
                )}
              </td>

              <td>
                <button onClick={() => startEdit(s)}>Edit</button>
                <button onClick={() => deleteStudent(s._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <hr />

      {/* ================= SUBJECT TABLE ================= */}
      <h2>Subjects</h2>

      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Credits</th>
            <th>Student ID</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {subjects.map((sub) => (
            <tr key={sub._id}>
              <td>{sub.name}</td>
              <td>{sub.credits}</td>
              <td>{sub.studentId}</td>
              <td>
                <button onClick={() => deleteSubject(sub._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}