import React, { useEffect, useState } from "react";

export default function Dashboard() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("access");

        const response = await fetch("http://127.0.0.1:8000/api/accounts/profiles/", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        // your backend returns a list, so pick the first one for now
        setProfile(data[0]);
      } catch (error) {
        console.error("Error loading profile:", error);
      }
    };

    fetchProfile();
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h1>Dashboard</h1>

      {!profile ? (
        <p>Loading profile...</p>
      ) : (
        <div>
          <h2>Welcome, {profile.username}</h2>
          <p>Email: {profile.email}</p>
          <p>UUID: {profile.uuid}</p>

          <hr />

          <h3>Quick Access</h3>
          <ul>
            <li><a href="/courses">View Courses</a></li>
            <li><a href="/subjects">View Subjects</a></li>
            <li><a href="/assignments">My Assignments</a></li>
            <li><a href="/create-assignment">Create Assignment</a></li>
          </ul>
        </div>
      )}
    </div>
  );
}
