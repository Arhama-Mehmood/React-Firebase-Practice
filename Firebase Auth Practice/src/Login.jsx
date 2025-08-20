import React, { useState } from "react";
import { auth } from "./firebase";
import {
  signInWithPopup,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
} from "firebase/auth";

const provider = new GoogleAuthProvider();

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const Login = () => {
    signInWithEmailAndPassword(auth, email, password)
      .then((value) => {
        alert("Login Successfully!");
        setEmail("");
        setPassword("");
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const signInWithGoogle=()=>{
    signInWithPopup(auth, provider)
  }

  return (
    <>
      <div style={{ margin: "20px" }}>
        <h2>Login Form</h2>
        <input
          onChange={(e) => setEmail(e.target.value)}
          value={email}
          style={{ padding: "10px", margin: "10px" }}
          type="email"
          placeholder="Enter your email..."
        />
        <br />
        <input
          onChange={(e) => setPassword(e.target.value)}
          value={password}
          style={{ padding: "10px", margin: "10px" }}
          type="password"
          placeholder="Enter Your Password..."
        />
        <br />
        <button style={{ padding: "10px", margin: "10px" }} onClick={Login}>
          Login
        </button><br />

         <h2>Or Signin with Google:</h2>
        <button style={{ padding: "10px", margin: "10px" }} onClick={signInWithGoogle}>
          SignIn via Google
        </button>
     
      </div>

      
    </>
  );
};

export default Login;
