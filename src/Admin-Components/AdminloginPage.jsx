import React, { useEffect, useState } from 'react'
import Form from 'react-bootstrap/Form'
import Button from 'react-bootstrap/Button';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
export default function AdminloginPage() {
    let [useadmin,setuseadmin] = useState([])

    let [getadmin,setgetadmin] = useState({
        name:"",
        password:""
    })


    useEffect(()=>{
        axios.get('http://localhost:2000/admins')
        .then((res)=>{
            setuseadmin(res.data)
        })
        .catch((err)=>{
            console.log('something went Worng',err);  
        })
    },[])

    console.log(useadmin);
    

    function HandleLogin(e) {
        let {name , value} = e.target
        setgetadmin((pre)=>({
            ...pre,
            [name] : value
        }))
    }

    let navigate = useNavigate()

    function ValidateLogin() {

        let FoundAdmin = useadmin.find((admin)=>{
            return admin.name === getadmin.name && admin.password === getadmin.password 
        })

        if (FoundAdmin){
            alert('login sucessfull')

            localStorage.setItem('Adminlogin',FoundAdmin.name)

            console.log(FoundAdmin.name);
            
            navigate('/adminhomepage')
        }else{
            alert('something went wrong')
        }
    }




  return (
    <div className='d-flex justify-content-center align-items-center vh-100 '>
      <Form  className='form-login'>
       <center><h2 style={{marginTop:"1px"}}>Login</h2></center> 
      <Form.Group className="mb-3 mt-1" controlId="formBasicEmail">
        <Form.Label>Name</Form.Label>
        <Form.Control type="text" placeholder="Enter name" name='name' value={getadmin.name} onChange={HandleLogin}  />
        <Form.Text className="text-muted">
          We'll never share your Details  with anyone else.
        </Form.Text>
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Password</Form.Label>
        <Form.Control type="password" placeholder="Password" name='password' value={getadmin.password}  onChange={HandleLogin} />
      </Form.Group>
      <Button onClick={ValidateLogin} variant="primary" type="button" className='btn'>
        Login
      </Button>
      <p>Don't Have an Account? <Link to={'/adminsignup'} style={{textDecorationLine:"none"}}>signup</Link> </p>
    </Form>

    </div>
  )
}
