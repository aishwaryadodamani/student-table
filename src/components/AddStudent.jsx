import React, { useState } from "react";

const AddStudent = ({ addStudent }) => {

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [age,setAge] = useState("");

  const handleSubmit = (e) => {

    e.preventDefault();

    if(!name || !email || !age){
      alert("All fields required");
      return;
    }

    const emailPattern = /\S+@\S+\.\S+/;

    if(!emailPattern.test(email)){
      alert("Invalid Email");
      return;
    }

    addStudent({name,email,age});

    setName("");
    setEmail("");
    setAge("");
  };

  return (

    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded shadow mb-8 flex gap-4 flex-wrap justify-center"
    >

      <input
        type="text"
        placeholder="Name"
        className="border p-2 rounded"
        value={name}
        onChange={(e)=>setName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Email"
        className="border p-2 rounded"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
      />

      <input
        type="number"
        placeholder="Age"
        className="border p-2 rounded"
        value={age}
        onChange={(e)=>setAge(e.target.value)}
      />

      <button
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Add Student
      </button>

    </form>

  );
};

export default AddStudent;