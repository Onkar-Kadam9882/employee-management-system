import "./Dashboard.css"
import EmployeeCard from "../components/Employee-card";

function Dashboard({ employees }){

    const totalEmployees = employees.length;

    const activeEmployees = employees.filter(
    (employee) => employee.status === "Active"
    ).length;

    const inactiveEmployees = employees.filter(
        (employee) => employee.status === "Inactive"
    ).length;

    const today = new Date();

    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(today.getDate() - 30);

    const newEmployees = employees.filter((employee) => {
        if (!employee.joiningDate) return false;

        const joiningDate = new Date(employee.joiningDate);

        return joiningDate >= thirtyDaysAgo &&
            joiningDate <= today;
    }).length;

    return(
        <div className="dashboard">

            <div className="employee-cards">

           <EmployeeCard
           title = "Total Employees"
           count = {totalEmployees}
           />

           <EmployeeCard 
           title = "Active Employees"
           count = {activeEmployees}
           />

           <EmployeeCard 
           title = "Inactive Employees"
           count = {inactiveEmployees}
           />

           <EmployeeCard 
           title = "New Employees"
           count = {newEmployees}
           />

           </div>
        </div>
    );
}

export default Dashboard;