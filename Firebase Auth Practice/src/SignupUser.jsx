import React, { useState } from "react";
import { auth } from "./firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";

const signupUser = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const signupUser = () => {
        createUserWithEmailAndPassword(auth, email, password).then((value) => {
            console.log(value); setEmail(""); setPassword("")
        });
    };

    return (
        <>
            <div style={{ margin: "20px" }}>
                <h2>SignUp Form </h2>
                <input
                    value={email}
                    style={{ padding: "10px", margin: "10px" }}
                    onChange={(e) => setEmail(e.target.value)
                    }
                    type="email"
                    placeholder="Enter your email..."
                /> <br />

                <input
                    value={password}
                    style={{ padding: "10px", margin: "10px" }}
                    onChange={(e) => setPassword(e.target.value)}
                    type="password"
                    placeholder="Enter your password..."
                /><br />

                <button style={{ padding: "10px", margin: "10px" }} onClick={signupUser}>
                    {" "}
                    Submit{" "}
                </button>
            </div>
        </>
    );
};

export default signupUser;
