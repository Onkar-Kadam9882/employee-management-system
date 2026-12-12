function EmployeeCard({title, count}){
    return(
        <div className="employee-card">
            <h2>{title}</h2>
            <p>{count}</p>
        </div>
    );
}

export default EmployeeCard;