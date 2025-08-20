import React, { useEffect, useState } from "react";
import SignupUser from "./signupUser";
import Login from "./Login";
import { auth } from "./firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import CRUD from "./Firestore/CRUD";

const App = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        // Yes, You are Loggin In!
        setUser(user);
        console.log(`Hellow! ${user.email} You Are Logged In!`);
      } else {
        // You are Logged Out!
        console.log("You are Logged Out!");
      }
    });
  }, []);

  if (user === null) {
    return (
      <>
      <CRUD/>
        <SignupUser />
        <Login />
      </>
    );
  }

  return (
    <>
      <CRUD/>
      <h2>Hellow! {user.email}</h2>
      <button onClick={signOut(auth)}> Logged Out</button>
    </>
  );
};

export default App;
