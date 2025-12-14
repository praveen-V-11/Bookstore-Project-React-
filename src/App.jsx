import React, { useState } from 'react'

import {BrowserRouter,Routes,Route} from "react-router-dom"
import LandingPage from './component/LandingPage'
import AdminloginPage from './Admin-Components/AdminloginPage'
import AdminSignup from './Admin-Components/AdminSignup'
import AdminHomepage from './Admin-Components/AdminHomepage'
 export default function App() {
  let [mode,setmode] = useState('light')


  return (
    <div style={{backgroundColor:mode?('#fff'):('#333'),
      color:mode?('#333'):('#fff')
    }}  >

      <BrowserRouter>
         
      <Routes>
        <Route path='/' element={<LandingPage/>}/>
        <Route path='/adminlogin' element={<AdminloginPage/>}/>
        <Route path='/adminsignup' element={<AdminSignup/>}/>
        <Route path='/adminhomepage/*' element={<AdminHomepage/>}/>
      </Routes>
      
      </BrowserRouter>
    </div>
  )
} 
