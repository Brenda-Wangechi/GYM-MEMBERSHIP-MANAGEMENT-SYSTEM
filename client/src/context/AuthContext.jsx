import React, { createContext, useContext, useState } from "react";
import { loginUser, registerUser } from "../services/authService";


const AuthContext = createContext();


export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );


  const [token, setToken] = useState(
    localStorage.getItem("token") || null
  );



  const login = async (credentials) => {

    const data = await loginUser(credentials);


    localStorage.setItem(
      "token",
      data.access_token
    );


    localStorage.setItem(
      "user",
      JSON.stringify(data.user)
    );


    setToken(data.access_token);

    setUser(data.user);


    return data;

  };



  const register = async (userData) => {

    return await registerUser(userData);

  };



  const logout = () => {

    localStorage.removeItem("token");

    localStorage.removeItem("user");


    setToken(null);

    setUser(null);

  };



  return (

    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        register,
        logout,
        isAuthenticated: !!token,
      }}
    >

      {children}

    </AuthContext.Provider>

  );

};



export const useAuth = () => {

  return useContext(AuthContext);

};