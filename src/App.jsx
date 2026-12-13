import {BrowserRouter, Routes, Route} from "react-router-dom"
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar"; 
import Dashboard from "./pages/Dashboard";
import AddEmployee from "./pages/AddEmployee"
import EmployeeList from "./pages/EmployeeList";
import { useState, useEffect } from "react";

import "./App.css";


function App() {

   const [employees, setEmployees] = useState(() => {
    const savedEmployees = localStorage.getItem("employees");

    return savedEmployees
    ? JSON.parse(savedEmployees)
    :
    [
    {
        id: 1,
        name: "Rahul Sharma",
        email: "rahul@gmail.com",
        department: "IT",
        designation: "Frontend Developer",
        salary: 35000,
        status: "Active",
        joiningDate: "2026-11-01"
    },
    {
        id: 2,
        name: "Priya Patil",
        email: "priya@gmail.com",
        department: "HR",
        designation: "HR Executive",
        salary: 30000,
        status: "Inactive",
        joiningDate: "2026-12-01"
    },
    {
        id: 3,
        name: "Amit Kulkarni",
        email: "amit@gmail.com",
        department: "Finance",
        designation: "Accountant",
        salary: 40000,
        status: "Active",
        joiningDate: "2026-02-16"
    }
    ]
  });
   

    useEffect(() => {
      localStorage.setItem("employees", JSON.stringify(employees));
    }, [employees]);

  return (
    <BrowserRouter>
    <div>
      <Navbar/>
      <div className="main-layout">
        <Sidebar/>

      <Routes>
        <Route path="/" element = {<Dashboard employees={employees}/>} />
        <Route path="/add-employee" element = {<AddEmployee employees={employees}
        setEmployees={setEmployees} 
        />} 
        />
        <Route path="/employees" element={<EmployeeList employees={employees}
        setEmployees={setEmployees}
        />} 
        />
      </Routes>
        
      </div>
      
    </div>
    </BrowserRouter>
  );
}

export default App;
