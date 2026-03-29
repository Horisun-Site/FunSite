import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import Details from './Pages/Details'
import Standard from './Pages/Standard'
import Dash from './Pages/Dash'
import Info from './Pages/Info'

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/details' element={<Details/>}/>
        <Route path='/standard' element={<Standard/>}/>
        <Route path='/dash' element={<Dash/>}/>
        <Route path='/info' element={<Info/>}/>
      </Routes>
    </Router>
  )
}

export default App