import React from "react";
import { useGoogleLogin } from "@react-oauth/google";
import { googleAuth } from "../api/api";
import {useNavigate} from "react-router-dom"
const GoogleLogin = () => {
  const navigate=useNavigate()
  const responseGoogle = async (authResult) => {
    try {
   
      if (authResult.code) {
        const result = await googleAuth(authResult.code);
      
        const {  name, eamil, token, userId } = result.data;
        const obj= {  name, eamil, token, userId } 
        localStorage.setItem('user-info',JSON.stringify(obj))
        navigate("/")
        console.log("result.data.user.......", result.data);
      }
    } catch (error) {
      console.log("Erro while requesting google code:", error);
    }
  };
  const googleLogin = useGoogleLogin({
    onSuccess: responseGoogle,
    onError: responseGoogle,
    flow: "auth-code",
  });
  return (
    <div className="App">
      <button onClick={googleLogin}>GoogleLogin</button>
    </div>
  );
};

export default GoogleLogin;
