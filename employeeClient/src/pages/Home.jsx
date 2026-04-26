import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
  const styleValues = {
    minHeight: '80vh',
    backgroundImage: "url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80')",
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  }

  return (
    <div style={styleValues} className='container-fluid d-flex justify-content-center align-items-center'>
      <div className='w-50 border shadow p-5 bg-light bg-opacity-75 rounded text-center'>
        <h1 className='text-success fw-bold mb-4'>Empower HR System</h1>
        <p className='lead mb-4 text-dark'>Streamline your workforce management with ease and precision.</p>
        <Link className='btn btn-success btn-lg px-5 shadow-sm' to={'/employees'}>
          Enter Management System
        </Link>
      </div>
    </div>
  )
}

export default Home
