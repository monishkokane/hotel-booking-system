// BookRooms.jsx
import React, { useState, useEffect, useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { RoomsContext } from "../App";

export default function BookRooms() {
  const location = useLocation();
  const formData = location.state;
  const { rooms, setRooms } = useContext(RoomsContext);
  const navigate = useNavigate();

  const { checkIn, checkOut, adults, child, roomType, pricePerNight , title } = formData;

  const [paymentType, setPaymentType] = useState("");
  const [paymentDetails, setPaymentDetails] = useState({});
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    if (!checkIn || !checkOut) {
      setTotalPrice(0);
      return;
    }

    const start = new Date(`${checkIn}T00:00:00`);
    const end = new Date(`${checkOut}T00:00:00`);

    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      setTotalPrice(0);
      return;
    }

    const nightly = Number(String(pricePerNight).replace(/[^0-9.]/g, "")) || 0;
    const ms = end.getTime() - start.getTime();
    const nights = Math.max(1, Math.ceil(ms / 86400000));

    setTotalPrice(nights * nightly);
  }, [checkIn, checkOut, pricePerNight]);

  const handleBooking = () => {
   if (paymentType === "UPI" && !paymentDetails.upi) {
    Swal.fire({
      icon: "error",
      title: "Missing UPI ID",
      confirmButtonColor: "#a1744a",
      text: "Please enter a valid UPI ID.",
    });
    return;
  }

  //  Validate Credit Card
  if (paymentType === "Credit Card") {
    if (!paymentDetails.cardNumber || paymentDetails.cardNumber.length < 16) {
      Swal.fire({
        icon: "error",
        title: "Invalid Card Number",
        confirmButtonColor: "#a1744a",
        text: "Card number must be 16 digits.",
      });
      return;
    }
    if (!paymentDetails.expiry || !/^(0[1-9]|1[0-2])\/\d{2}$/.test(paymentDetails.expiry)) {
      Swal.fire({
        icon: "error",
        title: "Invalid Expiry",
        confirmButtonColor: "#a1744a",
        text: "Expiry date must be in MM/YY format.",
      });
      return;
    }
    if (!paymentDetails.cvv || paymentDetails.cvv.length !== 3) {
      Swal.fire({
        icon: "error",
        title: "Invalid CVV",
        confirmButtonColor: "#a1744a",
        text: "CVV must be 3 digits.",
      });
      return;
    }
   }

    const newStart = new Date(`${checkIn}T00:00:00`);
    const newEnd = new Date(`${checkOut}T00:00:00`);

    const roomIndex = rooms.findIndex((r) => r.title === formData.title);
    if (roomIndex === -1) return;

    const room = rooms[roomIndex];
    const existingBookings = room.bookings || [];

    // Check for overlapping bookings
    const hasConflict = existingBookings.some((b) => {
      const existingStart = new Date(`${b.checkIn}T00:00:00`);
      const existingEnd = new Date(`${b.checkOut}T00:00:00`);
      return newStart < existingEnd && newEnd > existingStart;
    });

    if (hasConflict) {
      Swal.fire({
        icon: "error",
        title: "Room Unavailable",
        text: "This room is already booked for selected dates.",
        confirmButtonColor: "#a1744a"
      });
      return;
    }

    // Save booking
    const updatedBookings = [...existingBookings, { checkIn, checkOut }];

    const updatedRooms = rooms.map((r, idx) =>
      idx === roomIndex ? { ...r, bookings: updatedBookings } : r
    );

    setRooms(updatedRooms);
    localStorage.setItem("roomsData", JSON.stringify(updatedRooms));

    Swal.fire({
      icon: "success",
      title: "Booking Successful",
      text: `Your ${title} has been booked from ${checkIn} to ${checkOut} Dates.`,
      confirmButtonColor: "#a1744a",
    });

    navigate("/rooms"); 
  };

  const renderPaymentFields = () => {
    if (paymentType === "UPI") {
      return (
        <input
          type="text"
          id="upiID"
          name="upiID"
          placeholder="Enter UPI ID (e.g. example@upi)"
          onChange={(e) =>
            setPaymentDetails({ ...paymentDetails, upi: e.target.value })
          }
          required
        />
      );
    }
    if (paymentType === "Credit Card") {
      return (
        <>
          <input
            type="text"
            id="cardnumber"
            name="cardnumber"
            placeholder="Card Number"
            maxLength="16"
            onChange={(e) =>
              setPaymentDetails({
                ...paymentDetails,
                cardNumber: e.target.value,
              })
            }
            required
          />
          <input
            type="text"
            id="expdate"
            name="expdate"
            placeholder="Expiry Date (MM/YY)"
            maxLength="5"
            onChange={(e) =>
              setPaymentDetails({ ...paymentDetails, expiry: e.target.value })
            }
            required
          />
          <input
            type="password"
            id="cvv"
            name="cvv"
            placeholder="CVV"
            maxLength="3"
            onChange={(e) =>
              setPaymentDetails({ ...paymentDetails, cvv: e.target.value })
            }
            required
          />
        </>
      );
    }
    return null; // Cash requires no extra input
  };

  return (
    <div
      className="container-fluid w-100 d-flex"
      style={{
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f3e9dc",
        width: "100%",
      }}
    >
      <div className="booking-card">
        <h1>Booking Details</h1>
        <p><strong>Check-in: </strong> {checkIn}</p>
        <p><strong>Check-out: </strong> {checkOut}</p>
        <p><strong>Adults: </strong> {adults}</p>
        <p><strong>Children: </strong> {child}</p>
        <p><strong>Room Type: </strong> {roomType}</p>
        <p><strong>Price per Night: </strong> {pricePerNight}</p>
        <p><strong>Total Price: </strong> ${totalPrice}.00</p>
        <hr />
        <div className="payment-section">
          <label htmlFor="paymentType"><strong>Payment Type: </strong></label>
          <select
            value={paymentType}
            id="paymentType"
            name="paymentType"
            onChange={(e) => setPaymentType(e.target.value)}
            required
          >
            <option value="">Select Payment Method</option>
            <option value="Credit Card">Credit Card</option>
            <option value="UPI">UPI</option>
            <option value="Cash">Cash</option>
          </select>

          {renderPaymentFields()}

          <button onClick={handleBooking}>Book Now</button>
        </div>
      </div>
    </div>
  );
}
