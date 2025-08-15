export default function Dashboard({ studentCount }) {
  return (
    <section className="bg-white rounded-md shadow">
      <h1 className="text-2xl font-bold">Welcome to Student Manager</h1>
      <p className="text-gray-700">Total Students: {studentCount}</p>
    </section>
  );
}
