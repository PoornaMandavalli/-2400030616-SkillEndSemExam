// src/StudentsTable.jsx
import React, { useMemo, useState } from "react";

export default function StudentsTable() {
  const [rows, setRows] = useState([
    { id: 1, name: "Aisha", subject: "Math", score: 88 },
    { id: 2, name: "Rohit", subject: "Physics", score: 74 },
    { id: 3, name: "Maya", subject: "Chemistry", score: 92 },
    { id: 4, name: "Karan", subject: "English", score: 67 },
  ]);

  const SUBJECTS = ["All", "Math", "Physics", "Chemistry", "English"];

  const [sort, setSort] = useState({ key: "name", order: "asc" });
  const [subjectFilter, setSubjectFilter] = useState("All");
  const [minScore, setMinScore] = useState("");
  const [maxScore, setMaxScore] = useState("");

  const [newName, setNewName] = useState("");
  const [newSubject, setNewSubject] = useState("Math");
  const [newScore, setNewScore] = useState("");

  const [editing, setEditing] = useState({ id: null, value: "" });

  const displayed = useMemo(() => {
    let list = [...rows];
    if (subjectFilter !== "All") list = list.filter((r) => r.subject === subjectFilter);
    if (minScore !== "") list = list.filter((r) => r.score >= Number(minScore));
    if (maxScore !== "") list = list.filter((r) => r.score <= Number(maxScore));

    const order = sort.order === "asc" ? 1 : -1;
    list.sort((a, b) => {
      const A = typeof a[sort.key] === "string" ? a[sort.key].toLowerCase() : a[sort.key];
      const B = typeof b[sort.key] === "string" ? b[sort.key].toLowerCase() : b[sort.key];
      if (A < B) return -1 * order;
      if (A > B) return 1 * order;
      return 0;
    });
    return list;
  }, [rows, sort, subjectFilter, minScore, maxScore]);

  function toggleSort(key) {
    setSort((p) => ({ key, order: p.key === key && p.order === "asc" ? "desc" : "asc" }));
  }

  function addStudent(e) {
    e.preventDefault();
    const sc = Number(newScore);
    if (!newName.trim()) return alert("Enter name");
    if (!Number.isFinite(sc)) return alert("Enter valid score");
    setRows((r) => [{ id: Date.now(), name: newName.trim(), subject: newSubject, score: Math.round(sc) }, ...r]);
    setNewName(""); setNewScore(""); setNewSubject("Math");
  }

  function startEdit(row) { setEditing({ id: row.id, value: String(row.score) }); }
  function cancelEdit() { setEditing({ id: null, value: "" }); }
  function saveEdit(id) {
    const v = Number(editing.value);
    if (!Number.isFinite(v)) return alert("Enter valid score");
    setRows((r) => r.map((it) => (it.id === id ? { ...it, score: Math.round(v) } : it)));
    cancelEdit();
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Students Marks Table</h2>

      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <select value={subjectFilter} onChange={(e) => setSubjectFilter(e.target.value)}>
          {SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <input type="number" placeholder="Min" value={minScore} onChange={(e) => setMinScore(e.target.value)} />
        <input type="number" placeholder="Max" value={maxScore} onChange={(e) => setMaxScore(e.target.value)} />
        <button type="button" onClick={() => { setSubjectFilter("All"); setMinScore(""); setMaxScore(""); }}>Reset</button>
      </div>

      <form onSubmit={addStudent} style={{ marginBottom: 12, display: "flex", gap: 8 }}>
        <input placeholder="Student name" value={newName} onChange={(e) => setNewName(e.target.value)} />
        <select value={newSubject} onChange={(e) => setNewSubject(e.target.value)}>
          {SUBJECTS.filter(s => s !== "All").map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <input type="number" placeholder="Score" value={newScore} onChange={(e) => setNewScore(e.target.value)} />
        <button type="submit">Add</button>
      </form>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th onClick={() => toggleSort("name")}>Name {sort.key === "name" ? (sort.order === "asc" ? "↑" : "↓") : ""}</th>
            <th onClick={() => toggleSort("subject")}>Subject {sort.key === "subject" ? (sort.order === "asc" ? "↑" : "↓") : ""}</th>
            <th onClick={() => toggleSort("score")}>Score {sort.key === "score" ? (sort.order === "asc" ? "↑" : "↓") : ""}</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {displayed.map(row => (
            <tr key={row.id}>
              <td>{row.name}</td>
              <td>{row.subject}</td>
              <td>
                {editing.id === row.id ? (
                  <>
                    <input type="number" value={editing.value} onChange={(e) => setEditing(s => ({ ...s, value: e.target.value }))} />
                    <button type="button" onClick={() => saveEdit(row.id)}>Save</button>
                    <button type="button" onClick={cancelEdit}>Cancel</button>
                  </>
                ) : (
                  <>
                    {row.score} <button type="button" onClick={() => startEdit(row)}>Edit</button>
                  </>
                )}
              </td>
              <td><button type="button" onClick={() => setRows(r => r.filter(x => x.id !== row.id))}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
