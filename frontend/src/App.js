import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import CourseList from "./components/CourseList";
import Subjects from "./components/Subjects";
import MyAssignments from "./components/MyAssignments";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/courses" element={<CourseList />} />
        <Route path="/subjects" element={<Subjects />} />
        <Route path="/assignments" element={<MyAssignments />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
