import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './Components/Login'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Components/Home'
// import Home from './Components/Home'

function App() {
  

  return (
   <>
<BrowserRouter>
<Routes>
  <Route path='/' element={<Login/>}/>
  <Route path='/home' element={<Home/>}/>

</Routes>
</BrowserRouter>
   </>
  )
}

export default App
