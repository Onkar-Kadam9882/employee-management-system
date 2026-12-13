import "./AddEmployee.css";
import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function AddEmployee({ employees, setEmployees }){

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        department: "",
        designation: "",
        salary: "",
        joiningDate: ""
    });

    const [errors, setErrors] = useState({
        phone: "",
        salary: ""
    });

    const handleSubmit = (e) => {
    e.preventDefault();
    setErrors({
        phone: "",
        salary: ""
    });
    // Phone number validation
    if (!/^[0-9]{10}$/.test(formData.phone)) {
        setErrors((prev) => ({
            ...prev,
            phone: "Enter a valid 10-digit phone number"
        }));
        return;
    }

    // Salary validation
    if (Number(formData.salary) <= 0) {
        setErrors((prev) => ({
            ...prev,
            salary: "Salary must be greater than zero"
        }));
        return;
    }

    if (editEmployee) {
        setEmployees((prevEmployees) =>
            prevEmployees.map((employee) =>
                employee.id === editEmployee.id
                    ? { ...employee, ...formData }
                    : employee
            )
        );
    } else {
        const newEmployee = {
            id: Date.now(),
            ...formData,
            status:"Active"
        };

        setEmployees((prevEmployees) => [
            ...prevEmployees,
            newEmployee
        ]);
    }

    navigate("/employees");
};

    const location = useLocation();
    const navigate = useNavigate();

    const [editEmployee, setEditEmployee] = useState(
        location.state?.employee || null
    );

    useEffect (() => {
        if(editEmployee)
            setFormData({
        name: editEmployee.name || "",
        email: editEmployee.email || "",
        phone: editEmployee.phone || "",
        department: editEmployee.department || "",
        designation: editEmployee.designation || "",
        salary: editEmployee.salary || "",
        joiningDate: editEmployee.joiningDate || ""
            });
    }, [editEmployee]);

    return(
        <div className="add-employee">
            <h2>
                {editEmployee? "Edit Employee" : "Add Employee"}
            </h2>
            <p>Enter your details below.</p>

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Employee Name</label>
                    <input type="text" placeholder="Enter employee name"
                    value={formData.name}
                    onChange={(e) => 
                        setFormData({
                            ...formData,
                            name: e.target.value
                        })
                    }
                    required
                    />
                </div>

                <div className="form-group">
                    <label>Email Address</label>
                    <input type="email" placeholder="Enter email address" 
                    value={formData.email}
                    onChange={(e) => 
                        setFormData({
                            ...formData,
                            email: e.target.value
                        })
                    }
                    required
                    />
                </div>

                <div className="form-group">
                    <label>Phone Number</label>
                    <input type="tel" placeholder="Enter phone number"
                    value={formData.phone}
                    onChange={(e) => 
                        setFormData({
                            ...formData,
                            phone: e.target.value
                        })
                    }
                    required
                    />
                    {errors.phone && (
                        <p className="error-message">{errors.phone}</p>
                    )}
                </div>

                <div className="form-group">
                    <label>Department</label>
                    <select value={formData.department}
                    onChange={(e) => 
                        setFormData({
                            ...formData,
                            department: e.target.value
                        })
                    }
                    required
                    >
                        <option value="">Select Department</option>
                        <option value="IT">IT</option>
                        <option value="HR">HR</option>
                        <option value="Finance">Finance</option>
                        <option value="Marketing">Marketing</option>
                    </select>
                </div>

                <div className="form-group">
                    <label>Designation</label>
                    <input type="text" placeholder="Enter designation" 
                    value={formData.designation}
                    onChange={(e) => 
                        setFormData({
                            ...formData,
                            designation: e.target.value
                        })
                    }
                    required
                    />
                </div>

                <div className="form-group">
                    <label>Salary</label>
                    <input type="number" min="1"
                    placeholder="Enter salary" 
                    value={formData.salary}
                    onChange={(e) => 
                        setFormData({
                            ...formData,
                            salary: e.target.value
                        })
                    }
                    required
                    />
                    {errors.salary && (
                    <p className="error-message">{errors.salary}</p>
                    )}
                </div>

                <div className="form-group">
                    <label>Joining Date</label>
                    <input type="date" 
                    value={formData.joiningDate}
                    onChange={(e) => 
                        setFormData({
                            ...formData,
                            joiningDate: e.target.value
                        })
                    } required
                    />
                </div>

                <button type="submit">
                    {editEmployee? "Update Employee": "Save Employee"}
                </button>
            </form>
        </div>
    );
}

export default AddEmployee;