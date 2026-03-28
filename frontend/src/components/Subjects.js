import React, { useEffect, useState } from "react";

export default function Subjects() {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSubjects() {
      try {
        const token = localStorage.getItem("access");

        const response = await fetch("http://127.0.0.1:8000/api/academics/subjects/", {
          headers: {
            "Authorization": `Bearer ${token}`,
          },
        });

        const data = await response.json();
        setSubjects(data);
      } catch (error) {
        console.log("Error fetching subjects:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchSubjects();
  }, []);

  if (loading) return <h3>Loading...</h3>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Subjects</h1>
      <ul>
        {subjects.map((sub) => (
          <li key={sub.uuid}>
            <strong>{sub.name}</strong> ({sub.code})
          </li>
        ))}
      </ul>
    </div>
  );
}
