import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom';

export default function AdminUpdateBook() {

  let [updatebook, setupdatebook] = useState({});
  let [changebook, setchange] = useState({
    bname: "",
    author: "",
    genre: "",
    relese_year: "",
    bimage: ""
  });

  const { id } = useParams();

  let navigate = useNavigate()
  // Fetch data
  useEffect(() => {
    axios.get(`http://localhost:2000/books/${id}`)
      .then((res) => {
        setupdatebook(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  // Copy API data into form state
  useEffect(() => {
    if (updatebook.bname) {
      setchange(updatebook);
    }
  }, [updatebook]);

  function Handlechnage(e) {
    let { name, value } = e.target;
    setchange((pre) => ({
      ...pre,
      [name]: value
    }));
  }


  function HandleUpdate(e) {
    e.preventDefault()
    axios.put(`http://localhost:2000/books/${id}`,changebook)
    .then((res)=>{
        console.log(res);
        alert('Book Updated sucessFully')
        navigate('/adminhomepage')
    })
    .catch((err)=>{
        console.log(err);
        
    })
  }

  return (
    <div className='d-flex justify-content-center align-items-center Add-books'>
      <form className='add-book-form'onSubmit={HandleUpdate}>
        <center><h2>UPDATE BOOK</h2></center>

        <label>Book Name:</label><br />
        <input type="text" name='bname' value={changebook.bname} onChange={Handlechnage} /><br />

        <label>Author:</label><br />
        <input type="text" name='author' value={changebook.author} onChange={Handlechnage} /><br />

        <label>Genre:</label><br />
        <input type="text" name='genre' value={changebook.genre} onChange={Handlechnage} /><br />

        <label>Release Year:</label><br />
        <input type="text" name='relese_year' value={changebook.relese_year} onChange={Handlechnage} /><br />

        <label>Book Image URL:</label><br />
        <input type="text" name='bimage' value={changebook.bimage} onChange={Handlechnage} /><br />

        <div className='d-flex justify-content-around'>
          <Link to="/adminhomepage">
            <button type="button" className='btn btn-warning'>Go Back</button>
          </Link>

          <button type="submit" className='btn btn-primary'>
            UPDATE BOOK
          </button>
        </div>
      </form>
    </div>
  )
}
