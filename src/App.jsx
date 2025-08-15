import { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Dashboard from "./components/Dashboard.jsx";
import StudentList from "./components/StudentList.jsx";
import AddStudent from "./components/AddStudent.jsx";

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/users")
      .then(res => res.json())
      .then(data => {
        const transformed = data.users.map(user => ({
          id: user.id,
          name: `${user.firstName} ${user.lastName}`,
          email: user.email,
          course: "Computer Science",
          status: user.gender === "male" ? "Active" : "Inactive"
        }));
        setStudents(transformed);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const addStudent = student => {
    setStudents(prev => [
      ...prev,
      { ...student, id: prev.length ? prev[prev.length - 1].id + 1 : 1 }
    ]);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-300 via-gray-50 to-blue-800 py-12 px-4">
      <Navbar />
      <div className="max-w-4xl mx-auto space-y-6">
        <Dashboard studentCount={students.length} />
        <AddStudent onAdd={addStudent} />
        {loading ? (
          <div className="text-blue-700 text-center py-6 animate-pulse text-xl font-semibold">
            Loading students...
          </div>
        ) : (
          <StudentList students={students} />
        )}
      </div>
    </main>
  );
}

export default App;
