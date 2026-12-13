import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./EmployeeList.css"

function EmployeeList({employees, setEmployees}){

    const [search, setSearch] = useState("");
    
    const navigate = useNavigate();

    const handleClick = () =>{
        navigate("/add-employee");
    };

    const filteredEmployees = employees.filter((employee) => 
    employee.name.toLowerCase().includes(search.toLowerCase()) ||
    employee.email.toLowerCase().includes(search.toLowerCase()) ||
    employee.department.toLowerCase().includes(search.toLowerCase())
    );

    const handleDelete = (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this employee?"
        )
        if(confirmDelete){
            setEmployees((prevEmployees) => 
            prevEmployees.filter((employee) => 
            employee.id !== id)
        );
        }
    };

    const handleStatusChange = (id) => {
    setEmployees((prevEmployees) =>
        prevEmployees.map((employee) =>
            employee.id === id
                ? {
                    ...employee,
                    status: employee.status === "Active"
                        ? "Inactive"
                        : "Active"
                }
                : employee
                )
            );
        };
    

    return(
        <div className="employee-list">
            <h2 className="employee-list-title">Employee List</h2>

            <input type="text" placeholder="Search employee..." className="employee-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            />

            <button className="add-employee-btn" onClick={handleClick}>Add Employee</button>


            <table className="employee-table">
                <thead>
                    <tr>
                        <th>Employee ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Department</th>
                        <th>Designation</th>
                        <th>Salary</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {filteredEmployees.length > 0? (
                        filteredEmployees.map((employee) => (
                            <tr key={employee.id}>
                                <td>{employee.id}</td>
                                <td>{employee.name}</td>
                                <td>{employee.email}</td>
                                <td>{employee.department}</td>
                                <td>{employee.designation}</td>
                                <td>{employee.salary}</td>
                                <td>
                                    <span className={employee.status === "Active"? 
                                    "status-active": "status-inactive"}>
                                        {employee.status || "Inactive"}
                                    </span>
                                    <button onClick={() => handleStatusChange(employee.id)}>
                                        Change Status
                                    </button>
                                </td>
                                <td>
                                    <button
                                    onClick={() => navigate("/add-employee", {
                                    state: { employee }
                                    })}
                                    >
                                    Edit
                                    </button>
                                    <button onClick={() => handleDelete(employee.id)}>
                                    Delete
                                    </button>
                                </td>
                                
                            </tr>
                        ))
                    ) :(
                        <tr>
                            <td colSpan="8">No employees found</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default EmployeeList;