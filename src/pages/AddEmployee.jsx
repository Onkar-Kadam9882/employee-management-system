import "./AddEmployee.css";
import { useState } from "react";

function AddEmployee(){

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        department: "",
        designation: "",
        salary: "",
        joiningDate: ""
    });

    const handlesubmit = (e) =>{
        e.preventDefault();
        console.log(formData);
    }
    return(
        <div className="add-employee">
            <h2>Add New Employee</h2>
            <p>Enter your details below.</p>

            <form onSubmit={handlesubmit}>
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
                    }/>
                </div>

                <div className="form-group">
                    <label>Department</label>
                    <select value={formData.department}
                    onChange={(e) => 
                        setFormData({
                            ...formData,
                            department: e.target.value
                        })
                    }>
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
                    }/>
                </div>

                <div className="form-group">
                    <label>Salary</label>
                    <input type="number" placeholder="Enter salary" 
                    value={formData.salary}
                    onChange={(e) => 
                        setFormData({
                            ...formData,
                            salary: e.target.value
                        })
                    }/>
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
                    }/>
                </div>

                <button type="submit">Add Employee</button>
            </form>
        </div>
    );
}

export default AddEmployee;