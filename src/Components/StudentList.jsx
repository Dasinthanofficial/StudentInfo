import React, { useContext } from "react";
import { StudentContext } from "../context/StudentContext";
import { Card, Text } from "@mantine/core";
import StudentForm from "./StudentForm";
const StudentList = () => {
  const { students } = useContext(StudentContext);
  return (
    <div>
        <StudentForm/>
      {students.map((student) => (
        <Card key={student.id}  style={{ margin: "10px 0"}}>
          <Text>Name: {student.name}</Text>
          <Text>Age: {student.age}</Text>
          <Text>Course: {student.course}</Text>
          <Text>Email: {student.email}</Text>
        </Card>
      ))}
    </div>
  );
};
export default StudentList;