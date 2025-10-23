import React from "react";
import { GoogleOAuthProvider } from "@react-oauth/google";
import "./App.css";
import GoogleLogin from "./user/GoogleLogin";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import Home from "./home/Home";
import Article from "./article/Article";
import Admin from "./admin/Admin";
import PagenotFound from "./PagenotFound";


function App() {
  const GoogleAuthWrapper=()=>{
    return(
      <GoogleOAuthProvider clientId="623535156143-jutlumgkaebtr0cod9k4rs7cajme60g4.apps.googleusercontent.com">
        <GoogleLogin></GoogleLogin>
      </GoogleOAuthProvider>
    )
  }
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<GoogleAuthWrapper />} />
          <Route path="/" element={<Home />} />
          <Route path="/article/:slug" element={<Article />} />
          <Route path="/admin" element={<Admin />} />
           <Route path="*" element={<PagenotFound />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
