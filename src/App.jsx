import './App.css'

import { Route, Routes } from 'react-router-dom'
import NavBar from './Components/NavBar'
import Home from './Components/Home'
import About from './Components/About'

import StudentList from "./Components/StudentList";
import StudentForm from "./Components/StudentForm";
import { Container, Title } from "@mantine/core";
function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/StudentList' element={<StudentList />}></Route>
        <Route path='/About' element={<About />}></Route>
      </Routes>
    </>
  )
}
export default App