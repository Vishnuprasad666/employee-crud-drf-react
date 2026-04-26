import React, { useState, useEffect } from 'react'
import { updateEmployeeApi } from '../services/allApis'
import base_url from '../services/base_url'

function EditEmployeeModal({ employee, isOpen, onClose, onRefresh }) {
  const [formData, setFormData] = useState({
    iname: "", age: "", department: "", email: "", salary: "", experience: "", picture: ""
  })
  const [preview, setPreview] = useState("")

  useEffect(() => {
    if (employee) {
      setFormData({
        iname: employee.iname,
        age: employee.age,
        department: employee.department,
        email: employee.email,
        salary: employee.salary,
        experience: employee.experience,
        picture: ""
      })
      if (employee.picture) {
        const imgUrl = employee.picture.startsWith('http') ? employee.picture : `${base_url}${employee.picture}`
        setPreview(imgUrl)
      }
    }
  }, [employee, isOpen])

  const handleFileUpload = (e) => {
    const file = e.target.files[0]
    setFormData({ ...formData, picture: file })
    setPreview(URL.createObjectURL(file))
  }

  const handleUpdate = async () => {
    const { iname, age, email, department, salary, experience } = formData
    if (!iname || !age || !email || !department || !salary || !experience) {
      alert("Please fill all fields")
      return
    }

    const employeeData = new FormData()
    employeeData.append('iname', iname)
    employeeData.append('age', age)
    employeeData.append('email', email)
    employeeData.append('department', department)
    employeeData.append('salary', salary)
    employeeData.append('experience', experience)

    if (formData.picture instanceof File) {
      employeeData.append('picture', formData.picture)
    }

    const header = { "Content-Type": "multipart/form-data" }
    const response = await updateEmployeeApi(employee.id, employeeData, header)

    if (response.status === 200) {
      alert("Employee updated successfully!")
      onRefresh()
      onClose()
    } else {
      alert("Update failed")
    }
  }

  if (!isOpen) return null

  return (
    <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content shadow">
          <div className="modal-header bg-warning text-dark">
            <h2 className="modal-title fs-5 text-center w-100">Edit Employee Details</h2>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body p-4">
            <label htmlFor="editfile" className="d-flex justify-content-center mb-3">
              <img
                src={preview || "https://www.shutterstock.com/image-vector/no-profile-user-avatar-icon-260nw-2479516635.jpg"}
                alt="profile"
                className="rounded-circle"
                width="150"
                height="150"
                style={{ objectFit: 'cover' }}
              />
              <input type="file" id="editfile" style={{ display: 'none' }} onChange={handleFileUpload} />
            </label>

            <input type="text" placeholder="Name" className="form-control mb-3" value={formData.iname} onChange={(e) => setFormData({ ...formData, iname: e.target.value })} />
            <input type="text" placeholder="Age" className="form-control mb-3" value={formData.age} onChange={(e) => setFormData({ ...formData, age: e.target.value })} />
            <input type="text" placeholder="Email" className="form-control mb-3" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
            <input type="text" placeholder="Department" className="form-control mb-3" value={formData.department} onChange={(e) => setFormData({ ...formData, department: e.target.value })} />
            <input type="text" placeholder="Salary" className="form-control mb-3" value={formData.salary} onChange={(e) => setFormData({ ...formData, salary: e.target.value })} />
            <input type="text" placeholder="Experience" className="form-control mb-3" value={formData.experience} onChange={(e) => setFormData({ ...formData, experience: e.target.value })} />

            <div className="d-flex justify-content-between mt-4">
              <button className="btn btn-success" onClick={handleUpdate}>Update</button>
              <button className="btn btn-danger" onClick={onClose}>Cancel</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EditEmployeeModal
