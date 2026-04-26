import React, { useState, useEffect } from 'react'
import { getAllEmployeesApi, deleteEmployeeApi } from '../services/allApis'
import EmployeeTable from '../components/EmployeeTable'
import AddEmployeeModal from '../components/AddEmployeeModal'
import EditEmployeeModal from '../components/EditEmployeeModal'
import ViewEmployeeModal from '../components/ViewEmployeeModal'

function Dashboard() {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeModal, setActiveModal] = useState(null)
  const [selectedEmployee, setSelectedEmployee] = useState(null)

  const fetchEmployees = async () => {
    const response = await getAllEmployeesApi()
    if (response.status === 200) {
      setEmployees(response.data)
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchEmployees()
  }, [])

  const handleDeleteClick = async (id) => {
    const response = await deleteEmployeeApi(id)
    console.log(response)
    if (response.status === 204 || response.status === 200) {
      fetchEmployees()
    } else {
      alert("Removing Employee Failed!")
    }
  }

  return (
    <div className="container py-5" style={{ minHeight: '70vh' }}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Employee Dashboard</h2>
        <button className="btn btn-primary" onClick={() => setActiveModal('add')}>
          Add New Employee
        </button>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        <EmployeeTable 
          employees={employees} 
          onEdit={(emp) => { setSelectedEmployee(emp); setActiveModal('edit') }} 
          onDelete={handleDeleteClick} 
          onView={(emp) => { setSelectedEmployee(emp); setActiveModal('view') }}
        />
      )}

      <AddEmployeeModal 
        isOpen={activeModal === 'add'} 
        onClose={() => setActiveModal(null)} 
        onRefresh={fetchEmployees}
      />

      <EditEmployeeModal 
        employee={selectedEmployee} 
        isOpen={activeModal === 'edit'} 
        onClose={() => setActiveModal(null)} 
        onRefresh={fetchEmployees}
      />

      <ViewEmployeeModal 
        employee={selectedEmployee} 
        isOpen={activeModal === 'view'} 
        onClose={() => setActiveModal(null)} 
      />
    </div>
  )
}

export default Dashboard
