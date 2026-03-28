import React, { useEffect, useState } from "react";

export default function MyAssignments() {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAssignments() {
      try {
        const token = localStorage.getItem("access");
        const user_uuid = localStorage.getItem("uuid");

        const response = await fetch(
          `http://127.0.0.1:8000/api/assignment/assignments/?professor=${user_uuid}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();
        setAssignments(data);
      } catch (err) {
        console.log("Error loading assignments:", err);
      } finally {
        setLoading(false);
      }
    }

    loadAssignments();
  }, []);

  if (loading) return <h3>Loading...</h3>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>My Assignments</h1>

      {assignments.length === 0 ? (
        <p>No assignments found.</p>
      ) : (
        <ul>
          {assignments.map((a) => (
            <li key={a.uuid}>
              <strong>{a.title}</strong> — Due: {new Date(a.due_date).toLocaleDateString()}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
