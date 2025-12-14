import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Link } from 'react-router-dom';
export default function AdminViewBook() {

  // A single book is an OBJECT, not an ARRAY
  let [singlebook, setSingleBook] = useState({});

  let { id } = useParams();
  console.log("Book ID:", id);

  let navigate = useNavigate()
  useEffect(() => {
    axios.get(`http://localhost:2000/books/${id}`)
      .then((res) => {
        console.log("Single book:", res.data);
        setSingleBook(res.data);   // ✅ Save the book data
      })
      .catch((err) => {
        console.log(err);
      });
  }, [id]);  // ✅ run effect whenever id changes


  function DeleteBook(id) {
    axios.delete(`http://localhost:2000/books/${id}`)
    .then((res)=>{
      console.log(res);
      alert('Book deleted SucessFully')
      navigate('/adminhomepage/')
    })
    .catch((err)=>{
      console.log(err);
    })
  }

  return (
    <div className='Single-book d-flex justify-content-center align-items-center   '>
      <div>
        <img 
        src={singlebook.bimage} 
        alt={singlebook.bname} 
        width="200px" 
      />
      <h2 >{singlebook.bname}</h2>
      <p><b>Author:</b> {singlebook.author}</p>
      <p><b>Genre:</b> {singlebook.genre}</p>
      <p><b>Release Year:</b> {singlebook.relese_year}</p>
      <div className='d-flex justify-content-around'> 
      <Link to={`/adminhomepage/adminupdatebooks/${singlebook.id}`}><button className='btn btn-info'>Edit</button> </Link>  
      <button className='btn btn-danger' onClick={()=>{DeleteBook(singlebook.id)}} >Delete</button>
      </div>
      </div>
      
      

    </div>
  );
}
