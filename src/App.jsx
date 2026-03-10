import React, { useState } from "react";
import studentsData from './data/student.json'
import AddStudent from './components/AddStudent'
import StudentTable from './components/StudentTable'
import ExcelDownload from "./components/ExcelDownload";

const App = () => {

  const [students, setStudents] = useState(studentsData);

  const addStudent = (student) => {
    setStudents([...students, { ...student, id: Date.now() }]);
  };

  const deleteStudent = (id) => {

    const confirmDelete = window.confirm("Delete this student?");

    if (confirmDelete) {
      setStudents(students.filter((stu) => stu.id !== id));
    }
  };

  return (

    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-3xl font-bold text-center mb-8">
        Students Table
      </h1>
      <ExcelDownload students={students} />

      <AddStudent addStudent={addStudent} />

      <StudentTable
        students={students}
        deleteStudent={deleteStudent}
      />

    </div>

  );
};

export default App;