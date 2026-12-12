import "./Sidebar.css";
import { Link } from "react-router-dom";

function Sidebar(){
    return(
        <div className="sidebar">
            <ul>
                <li><Link to="/">Dashboard</Link></li>
                <li><Link to="/employees">Employees</Link></li>
                <li><Link to="/add-employee">Add Employee</Link></li>
                <li><Link to="/settings">Settings</Link></li>
            </ul>
        </div>
    );
}

export default Sidebar;