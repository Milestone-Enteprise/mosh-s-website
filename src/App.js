import './App.css';
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Errands from "./pages/bookErrands"
import Navbar from "./components/navigation";
import Home from "./pages/Home";
import User from './pages/users'
import Bookings from './pages/bookings';
import Verify from './pages/verification';
import Protectedpages from './components/protectedpage';



function App() {
  return (
    <BrowserRouter basename={'http://Milestone-Enterprise.github.io/mosh-s-website'}>
      <Navbar />
      <Routes>
         <Route path="/" element={<Home />} />
         <Route element={<Protectedpages/>}>
            <Route path='/BookErrand' element={<Errands/>}/>
            <Route path='/yourErrands' element={<Bookings/>}/>
         </Route>
         <Route path='/users' element={<User/>}/>
         <Route path='/verification'element={<Verify/>}/>
      </Routes>
    </BrowserRouter>

  );
}

export default App;
