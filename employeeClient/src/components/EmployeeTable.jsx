import React from 'react'
import base_url from '../services/base_url'

const EmployeeTable = ({ employees, onEdit, onDelete, onView }) => {
  return (
    <div className="table-responsive shadow-sm rounded">
      <table className="table table-bordered table-hover align-middle mb-0 bg-white">
        <thead className="table-light text-secondary text-uppercase small fw-bold">
          <tr>
            <th className="px-4">ID</th>
            <th>Name</th>
            <th>Department</th>
            <th className="text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td className="px-4 text-muted">{emp.id}</td>
              <td>
                <div className="d-flex align-items-center gap-3">
                  <img 
                    src={emp.picture ? (emp.picture.startsWith('http') ? emp.picture : `${base_url}${emp.picture}`) : 'https://via.placeholder.com/48'} 
                    alt={emp.iname} 
                    className="rounded-circle"
                    style={{ width: '40px', height: '40px', objectFit: 'cover' }} 
                  />
                  <span className="fw-semibold">{emp.iname}</span>
                </div>
              </td>
              <td>
                <span className="badge rounded-pill bg-light text-dark border">
                  {emp.department}
                </span>
              </td>
              <td>
                <div className="d-flex justify-content-center gap-2">
                  <button className="btn btn-sm btn-info text-white px-3" onClick={() => onView(emp)}>
                    View More
                  </button>
                  <button className="btn btn-sm btn-warning text-dark px-3" onClick={() => onEdit(emp)}>
                    Edit
                  </button>
                  <button className="btn btn-sm btn-danger px-3" onClick={() => onDelete(emp.id)}>
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {employees.length === 0 && (
            <tr>
              <td colSpan="4" className="text-center py-5 text-muted">
                <h3>Employee Data Unavailable..!</h3>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

export default EmployeeTable
