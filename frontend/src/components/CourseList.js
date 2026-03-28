import React, { useEffect, useState } from "react";

export default function CourseList() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const token = localStorage.getItem("access");

        const response = await fetch("http://127.0.0.1:8000/api/academics/courses/", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();
        setCourses(data);
        setLoading(false);

      } catch (error) {
        console.error("Error fetching courses:", error);
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  if (loading) {
    return <p style={{ padding: "20px" }}>Loading courses...</p>;
  }

  return (
    <div style={{ padding: "30px" }}>
      <h2>Courses</h2>
      <hr />

      {courses.length === 0 ? (
        <p>No courses found.</p>
      ) : (
        <ul>
          {courses.map((course) => (
            <li key={course.uuid}>
              <strong>{course.name}</strong> — ({course.code})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
