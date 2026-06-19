import React, { useState } from "react";

function App() {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [status, setStatus] = useState("Pending");
  const [assignments, setAssignments] = useState([]);
  const [filter, setFilter] = useState("All");
  const[dueData,setDueData]=useState("");

  const addAssignment = () => {
    if (!title || !subject) {
      alert("Fill all fields");
      return;
    }

    const newAssignment = {
      id: Date.now(),
      title,
      subject,
      status,
      dueData,
    };

    setAssignments([...assignments, newAssignment]);
    setTitle("");
    setSubject("");
    setStatus("Pending");
  };

  const filteredAssignments =
    filter === "All"
      ? assignments
      : assignments.filter((item) => item.subject === filter);

  const submittedCount = assignments.filter(
    (item) => item.status === "Submitted"
  ).length;

  const pendingCount = assignments.filter(
    (item) => item.status === "Pending"
  ).length;

  const lateCount = assignments.filter(
    (item) => item.status === "Late"
  ).length;
  const deleteTask=(id)=>{
    setAssignments(assignments.filter(task=>task.id!==id));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Assignment Submission Tracker</h1>

      <h3>Dashboard</h3>
      <p>Submitted: {submittedCount}</p>
      <p>Pending: {pendingCount}</p>
      <p>Late: {lateCount}</p>

      <h3>Add Assignment</h3>


      <input
        type="text"
        placeholder="Assignment Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="text"
        placeholder="Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
      />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option>Pending</option>
        <option>Submitted</option>
        <option>Late</option>
      </select>

      <button onClick={addAssignment}
      style={{ 
        border:"2px solid blue",
        padding:"5 px 10px",
        borderRadius:"5px"
      }}
      >Add</button>
      <button onClick={()=>deleteTask(assignments.id)}>
        Delete
      </button>

      <hr />

      <h3>Filter by Subject</h3>

      <input
        type="text"
        placeholder="Enter Subject"
        onChange={(e) => setFilter(e.target.value || "All")}
      
      />
      <input
      type="data"
      value={dueData}
      onChange={(e)=>setDueData(e.target.value)}
      />
      <ul>
        {filteredAssignments.map((item) => (
          <li key={item.id}>
            <b>{item.title}</b> | {item.subject} |
            <span
  style={{
    color:
      item.status === "Submitted"
        ? "green"
        : item.status === "Pending"
        ? "orange"
        : "red",
    fontWeight: "bold",
  }}
>
  {item.status}
</span>
            <button onClick={() => deleteTask(item.id)}>
        Delete
      </button>
          </li>
          
        ))}
      </ul>
    </div>
  );
}

export default App;