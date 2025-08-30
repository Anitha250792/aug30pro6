import React, { Component } from "react";

class EmployeeCard extends Component {
  render() {
    const { employee, onPromote } = this.props;
    const { name, designation, department, isActive } = employee;

    return (
      <div style={{
        border: "1px solid #ccc",
        padding: "15px",
        margin: "10px",
        borderRadius: "5px",
        width: "250px"
      }}>
        <h3>{name}</h3>
        <p>Designation: {designation}</p>
        <p>Department: {department}</p>
        <p style={{ color: isActive ? "green" : "red" }}>
          {isActive ? "Available" : "Not Available"}
        </p>
        <button onClick={() => onPromote(name)}>Promote</button>
      </div>
    );
  }
}

export default EmployeeCard;
