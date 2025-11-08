import React from 'react'
import { Route, Routes } from 'react-router-dom'
import SignIn from './pages/signin.jsx'
import SignUp from './pages/signup.jsx'
export const serverURL = 'http://localhost:8000'
function App() {
  return (
    <Routes>
      {/* <Route path='/' element={<SignIn />} /> */}
      <Route path='/signin' element={<SignIn />} />
      <Route path='/signup' element={<SignUp />} />
    </Routes>
  )
}

export default App
