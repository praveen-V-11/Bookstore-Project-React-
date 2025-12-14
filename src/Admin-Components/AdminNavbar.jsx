import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
export default function AdminNavbar() {
    let  user = localStorage.getItem('Adminlogin')

    let navigate = useNavigate()
    function AdminLogout(params) {
      let logout = localStorage.removeItem('Adminlogin')
      console.log(logout ,'Loged out ');
      navigate('/adminlogin')
    }
  return (
    <div>
        <nav className='d-flex justify-content-around  bg-dark text-light p-3 align-items-center'>
            <h2>PS Books</h2>
            <h4 className=' text-decoration-none'><Link to={'/adminhomepage/adminaddbooks'} style={{textDecoration:"none" ,color:"white"}}>ADD BOOKS</Link></h4>
            <h4>Helo !  {user}</h4>
            <button className='btn btn-danger' onClick={AdminLogout}>Logout</button>
        </nav>
    </div>
  )
}

