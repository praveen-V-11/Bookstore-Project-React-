import axios, { Axios } from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'
export default function AdminAddBooks() {
    let [adminaddbooks,setaddbooks] = useState({
        bname:"",
        author:"",
        genre:"",
        relese_year:"",
        bimage:""
    })

    let navigate  = useNavigate()
    function HandleChange(e) {
      let {name , value} = e.target 
      setaddbooks((pre)=>({
        ...pre,
        [name] : value
      }))
    }

    function HandleAddbooks(e) {
      e.preventDefault()
      let payload  = adminaddbooks
      axios.post('http://localhost:2000/books',payload)
      .then((res)=>{
        console.log(res);
        alert('Book Added ')
        navigate('/adminhomepage')
      })
      .catch((err)=>{
        console.log(err);
        
      })
    }

    console.log(adminaddbooks);
  return (
    <div className='d-flex justify-content-center align-items-center Add-books'  >
      <form action=""  className='add-book-form' onSubmit={HandleAddbooks}>
       <center><h2>ADD BOOKS</h2></center> 
        <label htmlFor="">Book Name:</label><br />
        <input type="text" placeholder='bname' name='bname' value={adminaddbooks.bname} onChange={HandleChange} required/><br />
        <label htmlFor="">Autor:</label><br />
        <input type="text" placeholder='Author' name='author' value={adminaddbooks.author} onChange={HandleChange}   required/><br />
        <label htmlFor="">Genre:</label><br />
        <input type="text" placeholder='Genre' name='genre' value={adminaddbooks.genre} onChange={HandleChange}   required/><br />
        <label htmlFor="">Relese_Year:</label><br />
        <input type="text" placeholder='Relese_year' name='relese_year' value={adminaddbooks.relese_year} onChange={HandleChange}   required/><br />
        <label htmlFor="">Book Image:</label><br />
        <input type="text" placeholder='Book Image Url' name='bimage' value={adminaddbooks.bimage} onChange={HandleChange}   required/><br />
        <div className='d-flex justify-content-around ' >
      <Link className='mt-2' to={"/adminhomepage"}><button  className='btn btn-warning mt-2'>Go Back</button></Link>  
        <button className='btn btn-primary'>ADD BOOK</button>
        </div>
        
      </form>
    </div>
  )
}
