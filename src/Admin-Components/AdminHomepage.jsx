import React from 'react'
import {BrowserRouter , Routes ,Route} from 'react-router-dom'
import AdminNavbar from './AdminNavbar';
import AdminViewBook from './AdminViewBook'
import AdminViewAllBooks from './AdminViewAllBooks';
import AdminAddBooks from './AdminAddBooks';
import AdminUpdateBook from './AdminUpdateBook';

export default function AdminHomepage() {

    let user = localStorage.getItem("Adminlogin")

    console.log(user);

    
  return (
    <div>

      <AdminNavbar/>
        <Routes>
          <Route path='/' element={<AdminViewAllBooks/>} />
          <Route path='/adminviewbook/:id' element={<AdminViewBook/>} />
          <Route path='/adminaddbooks' element={<AdminAddBooks/>}/> 
          <Route path='/adminupdatebooks/:id' element={<AdminUpdateBook/>}/> 
        </Routes>
    </div>
  )
}
