
import Navbar from './components/Navbar'
import Home from './components/Home';
import About from './components/About';
import Rooms from './components/Rooms';
import Footer from './components/Footer';
import Contact from './components/Contact';
import Loader from './components/Loader';
import React, { createContext, useState, useEffect } from "react";
import Login from './components/Login';
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom"; 
import Signup from './components/Signup';
import LogoutPage from './components/LogoutPage';
import BookRooms from './components/BookRooms';
import RoomsDetails from './components/RoomsDetails';
import roomsData from './components/RoomsData.json';
import ScrollToTop from './components/ScrollToTop';

export const RoomsContext = createContext();

function App() {
  const [loading, setLoading] = useState(true);
  const [rooms, setRooms] = useState(roomsData);

  useEffect(() => {
    // Simulate page loading time
    setTimeout(() => {
      setLoading(false);
    }, 2000); // 2 seconds
  }, []);
  return (
    <>
     <RoomsContext.Provider value={{ rooms, setRooms }}>
        <Router>
         <ScrollToTop />
         <Navbar/>
          <Routes>
              <Route exact path="/" element={ loading ? <Loader/> : <Home/>}/>
              <Route exact path="/about" element={ loading ? <Loader/> : <About/>}/>
              <Route exact path="/rooms" element={ loading ? <Loader/> :<Rooms/>}/>
              <Route exact path="/contact" element={ loading ? <Loader/> :<Contact/>}/>
              <Route exact path="/login" element={ loading ? <Loader/> :<Login/>}/>
              <Route exact path="/signup" element={ loading ? <Loader/> :<Signup/>}/>
              <Route exact path="/logout" element={ loading ? <Loader/> :<LogoutPage/>}/>
              <Route exact path="/booking" element={ loading ? <Loader/> :<BookRooms/>}/>
              <Route exact path="/room-details" element={ loading ? <Loader/> :<RoomsDetails/>}/>
          </Routes>
          <Footer/>
        </Router>
      </RoomsContext.Provider>
    </>
  )
}

export default App
