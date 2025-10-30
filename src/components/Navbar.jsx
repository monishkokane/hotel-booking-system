import { Link} from "react-router-dom";
import { React,useState ,useEffect ,useContext } from "react";
import {UserContext} from "./userContext"

const Navbar = () => {

  const [scrolled, setScrolled] = useState(false);
  const { user } = useContext(UserContext);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50); 
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);



    const handleSignIn = () => {
      Swal.fire({
        icon: 'success', 
        title: 'Welcome Back!',
        text: 'You have successfully signed in.',
      });
    };

    

  return (
      <nav className={`navbar navbar-expand-lg custom-navbar ${scrolled ? "scrolled" : ""} fixed-top`}>
        <div className="container-fluid">
          <Link className="navbar-brand royal-logo" to="/">
            <img src="public\logo7.png" alt="logo" />
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav mx-auto mb-2 fs-5">
              <li className="nav-item font-color">
                <Link className="nav-link" to="/">
                  Home
                </Link>
              </li>
              <li className="nav-item font-color">
                <Link className="nav-link" to="/about">
                  About Us
                </Link>
              </li>
              <li className="nav-item font-color">
                <Link
                  className="nav-link"
                  to="/rooms">
                  Rooms
                </Link>
              </li>
               <li className="nav-item font-color">
                <Link
                  className="nav-link"
                  to="/contact">
                  Contact Us
                </Link>
              </li>
            </ul>
            {!user ? <Link to="/signup" className="explore-btn mx-3" onClick={handleSignIn}>Sign In</Link>
              : <Link to="/logout" className="explore-btn mx-3">Logout</Link>}
            <Link to="/rooms" className="book-now-btn btn">BOOK NOW</Link>
          </div>
        </div>
      </nav>
  );
};

export default Navbar;
