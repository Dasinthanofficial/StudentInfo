import React, { useState, useContext } from "react";
import { StudentContext } from "../context/StudentContext";
import { TextInput, Button } from "@mantine/core";

const StudentForm = () => {
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [course, setCourse] = useState("");
    const [email, setEmail] = useState("");
    const { addStudent } = useContext(StudentContext);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (name && age && course && email) {
            addStudent({ name, course, email, age: Number(age) });
            setName("");
            setAge("");
            setCourse("");
            setEmail("");
        }
    };

    return (
<>
        <h1 className="font-bold text-center text-2xl pt-8">Add New Student</h1>
        <p className=" text-center text-xl pt-2">Fill in the information below to register a new student</p>
        <form onSubmit={handleSubmit} style={{ marginBottom: 20 }} className="mx-150 bg-white shadow-lg rounded-2xl p-6 my-10 ">
            <TextInput
                label="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required

                unstyled
                classNames={{
                    input:
                        "w-full border border-gray-300 rounded-lg px-3 py-2 ",
                    label: "text-medium font-bold text-gray-700 my-3",
                }}

            />
            <TextInput
                label="Age"
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                required
                style={{ marginTop: "10px" }}
                unstyled
                classNames={{
                    input:
                        "w-full border border-gray-300 rounded-lg px-3 py-2 ",
                    label: "text-medium font-bold text-gray-700 mb-1",
                }}
            />
            <TextInput
                label="Course"
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                required
                style={{ marginTop: "10px" }}
                unstyled
                classNames={{
                    input:
                        "w-full border border-gray-300 rounded-lg px-3 py-2 ",
                    label: "text-medium font-bold text-gray-700 mb-1",
                }}
            />
            <TextInput
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{ marginTop: "10px" }}
                unstyled
                classNames={{
                    input:
                        "w-full border border-gray-300 rounded-lg px-3 py-2 ",
                    label: "text-medium font-bold  text-gray-700 mb-1",
                }}
            />
            <Button type="submit"
                unstyled
                style={{ marginTop: "10px" }}
                className="w-full bg-fuchsia-600 hover:bg-fuchsia-700 text-white font-semibold py-2 rounded-lg shadow-md ">
                Add Student
            </Button>
        </form>
        </>
    );
    
};

export default StudentForm;
