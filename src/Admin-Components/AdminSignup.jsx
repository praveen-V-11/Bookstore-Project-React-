import React, { useState } from 'react'
import  Form  from 'react-bootstrap/Form'
import  Button  from 'react-bootstrap/Button'
import { Link, useNavigate } from 'react-router-dom'
import axios from "axios"
export default function AdminSignup() {
    let [admins,setadmins] = useState({
        name:"",
        email:"",
        password:""
    })

    let navigate = useNavigate()

    function HandleChange(e) {
        let {name , value} = e.target 

        setadmins((pre)=>({
            ...pre,
            [name] : value
        }))
    }

    

    function SubmitAdmin(e) {
        e.preventDefault()
        let payload = admins 
        axios.post('http://localhost:2000/admins',payload)
    .then((res)=>{
        console.log(res);
        navigate('/adminlogin')
    })
    .catch((err)=>{
        console.log('somthing went worng',err);
    })
        
    }

    

    





  return (
    <div>
      <div className='d-flex justify-content-center align-items-center vh-100 '>
            <Form  className='form-signup' onSubmit={SubmitAdmin}>
             <center><h2 style={{marginTop:"1px"}}>Sign Up</h2></center> 
            <Form.Group className="mb-3 mt-1" controlId="formBasicEmail">
              <Form.Label>Name</Form.Label>
              <Form.Control type="text" placeholder="Enter name" name='name' value={admins.name} onChange={HandleChange} required/>
              <Form.Text className="text-muted">
                We'll never share your Details  with anyone else.
              </Form.Text>
            </Form.Group>

             <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" placeholder="email" name='email' value={admins.email} onChange={HandleChange} required/>
            </Form.Group>
      
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Password</Form.Label>
              <Form.Control type="password" placeholder="Password" name='password' value={admins.password} onChange={HandleChange} required/>
            </Form.Group>
            <Button variant="primary" type="submit" className='btn'>
              Sign Up
            </Button>
            <p>Already  Have an Account? <Link to={'/adminlogin'} style={{textDecorationLine:"none"}}>Login</Link> </p>
          </Form>
          </div>
    </div>
  )
}
