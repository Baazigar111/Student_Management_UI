import { useState } from "react";

export default function StudentList({ students }) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="bg-white rounded-md shadow p-6 overflow-x-auto">
      <input
        type="text"
        placeholder="Search students by name"
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
        className="w-full mb-4 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="text-left px-4 py-2 border-b">ID</th>
            <th className="text-left px-4 py-2 border-b">Name</th>
            <th className="text-left px-4 py-2 border-b">Email</th>
            <th className="text-left px-4 py-2 border-b">Course</th>
            <th className="text-left px-4 py-2 border-b">Status</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.length === 0 ? (
            <tr>
              <td colSpan="5" className="text-center p-4 text-gray-500">
                No students found.
              </td>
            </tr>
          ) : (
            filteredStudents.map(student => (
              <tr key={student.id} className="even:bg-gray-50">
                <td className="px-4 py-2 border-b">{student.id}</td>
                <td className="px-4 py-2 border-b">{student.name}</td>
                <td className="px-4 py-2 border-b">{student.email}</td>
                <td className="px-4 py-2 border-b">{student.course}</td>
                <td className="px-4 py-2 border-b">{student.status}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </section>
  );
}
