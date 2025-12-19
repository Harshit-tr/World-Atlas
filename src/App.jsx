import React from 'react'
import './App.css'
import { Home } from './components/home'
import { About } from './components/about'
import  Contact  from './components/contact'
import Countries from './components/country'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Footer } from './components/fouter'
import  Header  from './components/header'
import CountryDetails from './components/countryDetails'
function App() {


  return (
    <>
      <Router>
        <Header/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/country" element={<Countries />} />
           <Route path="/country/:name" element={<CountryDetails />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </Router>
    </>
  )
}

export default App
