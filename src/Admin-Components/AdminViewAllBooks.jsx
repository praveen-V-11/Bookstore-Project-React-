import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
export default function AdminViewAllBooks() {
    let [books,setbooks] = useState([])

    let navigate = useNavigate()
    useEffect(()=>{
        axios.get('http://localhost:2000/books')
        .then((res)=>{
            setbooks(res.data)
        })
        .catch((err)=>{
            console.log(err);
        })
    },[])    
  return (
    <div className='viewAllProducts'>
      {books.map((book,index)=>{
        return(
            <>
            <div key={index} className='viewAllProducts2'>
                <Link to={`/adminhomepage/adminviewbook/${book.id}`} ><img src={book .bimage} alt=""  /></Link>
                <h5>Book Name: {book.bname}</h5>
                <p>Author:{book.author}</p>
                <p>Genre:{book.genre}</p>
                <p>Relese Year{book.relese_year}</p>
            </div>
            </>
        )
      })}
    </div>
  )
}
