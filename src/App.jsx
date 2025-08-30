import React, { useState } from "react";
import EmployeeList from "./components/EmployeeList";

const App = () => {
  const [employees, setEmployees] = useState([
    { name: "Alice", designation: "Junior Dev", department: "IT", isActive: true },
    { name: "Bob", designation: "Manager", department: "HR", isActive: false },
    { name: "Charlie", designation: "Team Lead", department: "IT", isActive: true },
  ]);

  const promoteEmployee = (name) => {
    const updatedEmployees = employees.map(emp => {
      if (emp.name === name) {
        return { ...emp, designation: "Senior " + emp.designation };
      }
      return emp;
    });
    setEmployees(updatedEmployees);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Employee Directory</h1>
      <EmployeeList employees={employees} onPromote={promoteEmployee} />
    </div>
  );
};

export default App;
