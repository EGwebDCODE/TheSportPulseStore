import { useState } from 'react'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Women from './pages/Women';
import Men from './pages/Men';
import Register from './pages/Register';

function App() {

  return (
    <Router>
      <Navbar/>
      <div className='container mt-4'>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/women' element={<Women/>}/>
          <Route path='/men' element={<Men/>}/>
          <Route path="/register" element={<Register/>}/>
        </Routes>
      </div>
    </Router>
  )
}

export default App
