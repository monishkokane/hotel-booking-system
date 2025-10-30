// RoomDetails.jsx
import React, { useState , useContext ,useEffect ,useParams } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import roomsData from "./RoomsData.json";
import Swal from "sweetalert2";
import { RoomsContext } from "../App";

// Icons
import { FaCoffee, FaWifi, FaUtensils, FaTv, FaPlane, FaCar } from "react-icons/fa";

const iconMap = {
  FaCoffee: <FaCoffee />,
  FaWifi: <FaWifi />,
  FaUtensils: <FaUtensils />,
  FaTv: <FaTv />,
  FaPlane: <FaPlane />,
  FaCar: <FaCar />,
};

const RoomsDetails = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const roomTitle = params.get("room");
  const { rooms , setRooms } = useContext(RoomsContext);

  // Normalize URL param for matching
  const normalizedParam = decodeURIComponent(roomTitle || "")
    .toLowerCase()
    .replace(/\s+/g, "-");

  // Find matching room
  const room = rooms.find(
    (r) => r.title.toLowerCase().replace(/\s+/g, "-") === normalizedParam
  );

  if (!room) {
    console.error("No matching room found for:", normalizedParam);
    return <h2>Room not found!</h2>;
  }

  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    checkIn: "",
    checkOut: "",
    adults: "",
    child: "",
    roomType: room.type || "Room",
    pricePerNight: room.price,
    status: room.status || "Available",
    title: room.title,
  });


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (new Date(formData.checkIn) >= new Date(formData.checkOut)) {
      Swal.fire("Invalid Dates", "Check-out must be after check-in!", "error");
      return;
    }
   // Swal.fire("You Are Re-directing To Booking Page!");
    navigate("/booking", { state: formData });
  };

  return (
    <div
      className="container-fluid w-100 vh-100 "
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        backgroundColor: "#f3e9dc"
      }}
    >
      <div
        style={{
          margin: "0 auto",
          padding: "20px",
          fontFamily: "Arial, sans-serif",
          maxWidth: "1500px",
        }}
      >
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "100px" }} className="mt-5">
          {/* LEFT: Room images & details */}
          <div className="mt-5">
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "2fr 1fr",
                gap: "10px",
                marginTop: "20px",
              }}
            >
              <img
                src={room.image[0]}
                alt={room.title}
                style={{
                  width: "100%",
                  height: "500px",
                  objectFit: "cover",
                  borderRadius: "8px",
                }}
              />
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {room.image.slice(1, 3).map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    alt={`Room ${index}`}
                    style={{
                      width: "100%",
                      height: "244px",
                      objectFit: "cover",
                      borderRadius: "8px",
                    }}
                  />
                ))}
              </div>
            </div>

            <h1 style={{ marginTop: "20px", fontWeight: "bold" , color:"#5a3e2b"}}>{room.title}</h1>
            <p style={{ color: "#666", fontSize: "18px" }}>{room.desc}</p>
            <p style={{ color: "#666", fontSize: "18px", fontWeight: "bold" }}>
              {room.price} / Night
            </p>

            <div style={{ color: "#f1c40f", fontSize: "18px", marginBottom: "15px" }}>
              {"★".repeat(room.rating)}
              {"☆".repeat(5 - room.rating)}
            </div>

            <p style={{ color: "#555", lineHeight: "1.6" }}>{room.description}</p>
          </div>

          {/* RIGHT: Booking form */}
          <form onSubmit={handleSubmit} >
            <div
              style={{
                background: "#f9f9f9",
                padding: "20px",
                borderRadius: "8px",
                border: "1px solid #ddd",
                height: "600px",
                marginTop: "60px",
              }}
            >
              <h3 style={{ marginBottom: "20px" , color:"#5a3e2b" }}>Book A Room</h3>

              <label htmlFor="checkIn">Check In Date</label>
              <input
                type="date"
                id="checkIn"
                name="checkIn"
                style={inputStyle}
                min={new Date().toISOString().split("T")[0]} 
                required
                onChange={handleChange}
              />

              <label style={{ marginTop: "15px" }} htmlFor="checkOut">Check Out Date</label>
              <input
                type="date"
                id="checkOut"
                name="checkOut"
                style={inputStyle}
                min={formData.checkIn || new Date().toISOString().split("T")[0]}
                required
                onChange={handleChange}
              />

              <label style={{ marginTop: "15px" }} htmlFor="adults">Adults</label>
              <select name="adults" id="adults" style={inputStyle} required onChange={handleChange}>
                <option value="">Select Adults</option>
                <option value="1">1 Adult</option>
                <option value="2">2 Adults</option>
                <option value="3">3 Adults</option>
                <option value="4">4 Adults</option>
              </select>

              <label style={{ marginTop: "15px" }} htmlFor="child">Child</label>
              <select name="child" id="child" style={inputStyle} onChange={handleChange}>
                <option value="">Select Child</option>
                <option value="1">1 Child</option>
                <option value="2">2 Child</option>
                <option value="3">3 Child</option>
              </select>

              <label style={{ marginTop: "15px" }} htmlFor="roomType">Room Type</label>
              <select
                name="roomType" 
                id="roomType"
                style={inputStyle}
                value={formData.roomType}
                onChange={handleChange}
                required
              >
                <option value="" id="selectroom">Select Room</option>
                <option value="Single Room" id="Single">Single</option>
                <option value="Double Room" id="Double">Double</option>
                <option value="Family Room" id="Family">Family</option>
                <option value="Luxury Room" id="Luxury">Luxury</option>
              </select>

              <button
                type="submit"
                style={{
                  marginTop: "20px",
                  padding: "12px",
                  width: "100%",
                  background: "#6b4f3f",
                  color: "#fff",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  fontSize: "16px",
                }}
              >
                Book Now
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  border: "1px solid #ccc",
  borderRadius: "5px",
  fontSize: "14px",
};

export default RoomsDetails;
