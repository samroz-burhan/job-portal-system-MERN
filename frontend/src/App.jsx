// eslint-disable-next-line no-unused-vars
import React from 'react'
import { Routes, Route } from "react-router-dom"

//Route imports
import Register from './pages/auth/Register'
import Login from './pages/auth/Login'
import VerifyOTP from './pages/auth/VerifyOTP'

function App() {
  return (
    <Routes>
      <Route path='/' element={ <Login /> } />
      <Route path='/register' element={ <Register /> } />
      <Route path='/register-otp' element={ <VerifyOTP /> } />
    </Routes>
  )
}

export default App