import React from 'react'
import base_url from '../services/base_url'

const ViewEmployeeModal = ({ employee, isOpen, onClose }) => {
  if (!isOpen || !employee) return null

  return (
    <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content shadow">
          <div className="modal-header bg-info text-white">
            <h5 className="modal-title">Employee Details</h5>
            <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
          </div>
          <div className="modal-body p-4 text-center">
            <img 
              src={employee.picture ? (employee.picture.startsWith('http') ? employee.picture : `${base_url}${employee.picture}`) : "https://www.shutterstock.com/image-vector/no-profile-user-avatar-icon-260nw-2479516635.jpg"} 
              alt="profile" className="rounded-circle mb-3 shadow-sm" width="150" height="150" style={{ objectFit: 'cover' }}
            />
            <div className="text-start mt-3">
              <p><strong>Name:</strong> {employee.iname}</p>
              <p><strong>Age:</strong> {employee.age}</p>
              <p><strong>Email:</strong> {employee.email}</p>
              <p><strong>Department:</strong> {employee.department}</p>
              <p><strong>Salary:</strong> ${parseFloat(employee.salary).toLocaleString()}</p>
              <p><strong>Experience:</strong> {employee.experience} Years</p>
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Close</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ViewEmployeeModal
