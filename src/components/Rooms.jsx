import React, { useState, useContext , useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import RoomsData from "./RoomsData.json";
import { UserContext } from "./userContext";
import Swal from "sweetalert2";
import {
  FaWifi,
  FaCoffee,
  FaUtensils,
  FaShuttleVan,
  FaCar,
  FaTv,
  FaPlane,
} from "react-icons/fa";
import ScrollToTop from "./ScrollToTop";

const roomData = RoomsData;
const iconMap = {
  FaCoffee: <FaCoffee />,
  FaWifi: <FaWifi />,
  FaUtensils: <FaUtensils />,
  FaTv: <FaTv />,
  FaPlane: <FaPlane />,
  FaCar: <FaCar />,
};

const Rooms = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const roomsPerPage = 6;

  const totalPages = Math.ceil(roomData.length / roomsPerPage);
  const startIndex = (currentPage - 1) * roomsPerPage;
  const currentRooms = roomData.slice(startIndex, startIndex + roomsPerPage);
  const selectedCategory = currentRooms.length > 0 ? currentRooms[0].type : "";
 
useEffect(() => {
  window.scrollTo({ top: 0, behavior: "smooth" });
}, [currentPage]);
  
  const handleNext = () => {
    if (currentPage < totalPages){
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrev = () => {
    if (currentPage > 1){
      setCurrentPage(currentPage - 1);
    }
  };


  const { user } = useContext(UserContext);
  const navigate = useNavigate();



  return (
    <>
      <div className="rooms-hero">
        <h2 className="text-center heading fw-bold mb-5">Explore Our Rooms</h2>
      </div>
      <div className="container py-5">
        <h2 className="text-center mt-4 mb-4 fw-bold rooms-heading">
          Rooms - {selectedCategory}
        </h2>
        <div className="row g-5 mt-2 mb-5">
          {currentRooms.map((room, index) => (
            <div className="col-md-4" key={index}>
              <div className="room-card position-relative">
                <span className="room-type-badge">{room.type}</span>
                <img src={room.image[0]} className="room-image" alt="room" />
                <div className="room-info">
                  <h5 className="room-title">{room.title}</h5>
                  <p className="room-desc">{room.desc}</p>
                  <div className="room-icons mb-3">
                    {room.icons.map((iconName, idx) => (
                      <span key={idx} className="me-2">
                        {iconMap[iconName]}
                      </span>
                    ))}
                  </div>
                  <div className="room-price">
                    Price: <strong>{room.price}</strong>/night
                  </div>
                </div>
                <Link
                  to={
                    user
                      ? `/room-details?room=${room.title.replace(/\s+/g, "-")}`
                      : "/login"
                  }
                  className="book-now-btn mx-4 my-4"
                  onClick={(e) => {
                    if (!user) {
                        e.preventDefault();
                        Swal.fire({
                            title: `Please Login First!`,
                            icon:"error",
                            confirmButtonColor: "#a1744a",
                            showClass: {
                            popup: `
                            animate__animated
                            animate__fadeInUp
                            animate__faster
                            `,
                      },
                       hideClass: {
                       popup: `
                          animate__animated
                          animate__fadeOutDown
                          animate__faster
                           `,
                       },
                       });
                      navigate("/login");
                    }
                  }}
                >
                  Book Now
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Controls */}
        <div className="d-flex mt-5 mb-5 justify-content-center align-items-center pagination-buttons">
          <button
            className="pagination-button"
            onClick={handlePrev}
            disabled={currentPage === 1}
          >
            ← Previous
          </button>
          <span className="fw-bold mx-3 text-dark">
            Page {currentPage} of {totalPages}
          </span>

          <button
            className="pagination-button"
            onClick={handleNext}
            disabled={currentPage === totalPages}
          >
            Next →
          </button>
        </div>
      </div>
    </>
  );
};

export default Rooms;
