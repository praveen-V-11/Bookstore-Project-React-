import React from 'react'
import { Link } from 'react-router-dom'
export default function LandingPage() {
  return (
    <div className='d-flex justify-content-around mt-5'>
      <div className=''>
       <Link to={'/adminlogin'}><h2>Admin</h2></Link> 
      </div>
      <div >
        <h2>User</h2>
      </div>
    </div>
  )
}
