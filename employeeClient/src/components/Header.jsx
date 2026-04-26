import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <div className='p-3 bg-success text-white d-flex justify-content-between align-items-center shadow'>
      <h1 className='m-0'>Manage Employees</h1>
      <Link to={'/'} className='btn btn-outline-light'>Go back</Link>
    </div>
  )
}

export default Header
