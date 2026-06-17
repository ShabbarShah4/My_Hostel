import StudentTable from "../components/StudentTable";

export default function Students({ students, setStudents }) {
  return (
    <div>
      <h1 className="text-white text-4xl font-bold mb-6">Students</h1>
      <StudentTable students={students} setStudents={setStudents} />
    </div>
  );
}
