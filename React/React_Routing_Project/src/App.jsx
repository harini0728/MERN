// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import { BrowserRouter, Router, Routes, Link, Route } from "react-router-dom";
import Home from "./components/Home";
import AboutUs from './components/AboutUs';
import ContactUs from "./components/ContactUs";
import Youtube from "./components/Youtube";

// import './App.css'

function App() {
  return (
    <>
      <BrowserRouter>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/about">AboutUs</Link>
          </li>
          <li>
            <Link to="/contact">ContactUs</Link>
          </li>
          <li>
            <Link to="/Youtube">Youtube</Link>
          </li>
        </ul>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutUs />}></Route>
          <Route path="/contact" element={<ContactUs />}></Route>
          <Route path="/youtube" element={<Youtube />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}
export default App
