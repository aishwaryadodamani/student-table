import React from "react";

const StudentTable = ({ students, deleteStudent }) => {

  return (

    <div className="bg-white shadow rounded p-6">

      <table className="w-full text-center">

        <thead className="bg-gray-200">

          <tr>
            <th className="p-3">Name</th>
            <th className="p-3">Email</th>
            <th className="p-3">Age</th>
            <th className="p-3">Actions</th>
          </tr>

        </thead>

        <tbody>

          {students.map((stu)=>(

            <tr key={stu.id} className="border-b">

              <td className="p-3">{stu.name}</td>
              <td className="p-3">{stu.email}</td>
              <td className="p-3">{stu.age}</td>

              <td>

                <button
                  onClick={()=>deleteStudent(stu.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );
};

export default StudentTable;