import React, { createContext, useState, useEffect } from "react";

export const UserContext = createContext();

export const UserProvider = ({ children }) => { 
  const [user, setUser] = useState();

useEffect(() => { 
  const savedUser = localStorage.getItem("currentUser"); 
  if (savedUser) { 
    setUser(JSON.parse(savedUser));
   }
  }, []);

// Save user to localStorage when it changes 
useEffect(() => { 
  if (user) { 
    localStorage.setItem("currentUser", JSON.stringify(user)); 
  } 
  else{ 
     localStorage.removeItem("currentUser");
   }
  }, [user]);

  const logout = () => {
    setUser(null); // Removes only current user
  };

  return (
    <UserContext.Provider value={{ user, setUser , logout }}>
      {children}
    </UserContext.Provider>
  );
};   













