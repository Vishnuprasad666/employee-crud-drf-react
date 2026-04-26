import React, { useState } from 'react'
import { addEmployeeApi } from '../services/allApis'

function AddEmployeeModal({ isOpen, onClose, onRefresh }) {
  const [formData, setFormData] = useState({
    iname: "", age: "", department: "", email: "", salary: "", experience: "", picture: ""
  })

  const [preview, setPreview] = useState("")

  const handleFileUpload = (e) => {
    const file = e.target.files[0]
    setFormData({ ...formData, picture: file })
    setPreview(URL.createObjectURL(file))
  }

  const handleSubmit = async () => {
    const { iname, age, email, department, salary, experience, picture } = formData
    if (!iname || !age || !email || !department || !salary || !experience || !picture) {
      alert("Enter valid Inputs")
    } else {
      const employeeData = new FormData()
      employeeData.append('iname', iname)
      employeeData.append('age', age)
      employeeData.append('email', email)
      employeeData.append('department', department)
      employeeData.append('salary', salary)
      employeeData.append('experience', experience)
      employeeData.append('picture', picture)
      
      const response = await addEmployeeApi(employeeData)
      console.log(response)
      if (response.status === 201) {
        alert("Employee added successfully!")
        setPreview("")
        setFormData({
          iname: "", age: "", department: "", email: "", salary: "", experience: "", picture: ""
        })
        onRefresh()
        onClose()
      } else {
        alert("Failed to add employee.")
      }
    }
  }

  if (!isOpen) return null

  return (
    <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content shadow">
          <div className="modal-header bg-success text-white">
            <h2 className="modal-title fs-5">Add Employee Details</h2>
            <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
          </div>
          <div className="modal-body p-4">
            <label htmlFor="addfile" className="d-flex justify-content-center mb-3">
              <img 
                src={preview ? preview : "https://www.shutterstock.com/image-vector/no-profile-user-avatar-icon-260nw-2479516635.jpg"} 
                alt="profile preview" 
                className="rounded-circle" 
                width="150" 
                height="150" 
                style={{ objectFit: 'cover' }}
              />
              <input type="file" id="addfile" style={{ display: 'none' }} onChange={(e) => handleFileUpload(e)} />
            </label>

            <input type="text" placeholder="Name" className="form-control mb-3" onChange={(e) => setFormData({ ...formData, iname: e.target.value })} />
            <input type="text" placeholder="Age" className="form-control mb-3" onChange={(e) => setFormData({ ...formData, age: e.target.value })} />
            <input type="text" placeholder="Email" className="form-control mb-3" onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
            <input type="text" placeholder="Department" className="form-control mb-3" onChange={(e) => setFormData({ ...formData, department: e.target.value })} />
            <input type="text" placeholder="Salary" className="form-control mb-3" onChange={(e) => setFormData({ ...formData, salary: e.target.value })} />
            <input type="text" placeholder="Experience" className="form-control mb-3" onChange={(e) => setFormData({ ...formData, experience: e.target.value })} />

            <div className="d-flex justify-content-between mt-4">
              <button className="btn btn-success" onClick={handleSubmit}>Submit</button>
              <button className="btn btn-danger" onClick={onClose}>Cancel</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AddEmployeeModal
