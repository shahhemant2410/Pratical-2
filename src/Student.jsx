import React from "react";
function Student(props) {
return (
<div className="w-72 rounded-xl bg-white p-6 shadow-lg transition duration-300 hover:scale-105 hover:shadow-2xl">
<h2  className="mb-4 text-center text-2xl font-bold text-blue-600">
Student Information
</h2>
<div className="space-y-3 text-gray-700">
<p><strong className="font-bold">Name:</strong> {props.name}</p>
<p><strong className="font-bold">Roll No:</strong> {props.rollNo}</p>
<p><strong className="font-bold">Course:</strong> {props.course}</p>
<p><strong className="font-bold">Marks:</strong> {props.marks}</p>
</div>
</div>
);
}
export default Student;