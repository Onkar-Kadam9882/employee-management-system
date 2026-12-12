import "./Dashboard.css"
import EmployeeCard from "../components/Employee-card";
import { useState } from "react";

function Dashboard(){

    const [count, setCount] = useState(25);

    return(
        <div className="dashboard">

            <div className="employee-cards">

           <EmployeeCard
           title = "Total Employees"
           count = {count}
           />

           <EmployeeCard 
           title = "Active Employees"
           count = {20}
           />

           <EmployeeCard 
           title = "Inactive Employees"
           count = {5}
           />

           <EmployeeCard 
           title = "New Employees"
           count = {8}
           />

           </div>
        <button className="btn1" onClick={() => setCount(prevcount => prevcount + 1)}>
            Add Employee
            </button>

        <button className="btn1"
        onClick={() => setCount(prevCount => Math.max(0, prevCount - 1))}
        >
        Remove Employee
        </button>

        </div>
    );
}

export default Dashboard;