import { useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { UserContext } from "./userContext";

const LogoutPage = () => {
  const navigate = useNavigate();
  const { logout } = useContext(UserContext);

  useEffect(() => {
    const savedUser = localStorage.getItem("currentUser");
    console.log(savedUser);
    if (savedUser) {
      const userObj = JSON.parse(savedUser);

      logout(); // clear from context and localStorage
       Swal.fire({
        icon: "success",
        title: "Logged Out",
        text: `${userObj.email || "You"} have been successfully logged out.`,
        confirmButtonColor: "#a1744a",
      }).then(() => {
        navigate("/login");
      });
   
    }
  }, [navigate, logout]);

  return (
    <div className="logout-container">
      <h2>Logging you out...</h2>
    </div>
  );
};

export default LogoutPage;
