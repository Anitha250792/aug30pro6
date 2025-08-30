import React from "react";
import EmployeeCard from "./EmployeeCard";

const EmployeeList = ({ employees, onPromote }) => {
  return (
    <div style={{ display: "flex", flexWrap: "wrap" }}>
      {employees.map(emp => (
        <EmployeeCard
          key={emp.name}
          employee={emp}
          onPromote={onPromote}
        />
      ))}
    </div>
  );
};

export default EmployeeList;
