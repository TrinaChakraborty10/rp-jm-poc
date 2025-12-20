import React, { useState } from "react";
import API from "../api/api";

function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    const res = await API.post("/login", null, {
      params: { email, password },
    });

    if (res.data.status === "success") {
      setUser(res.data);
    } else {
      alert(res.data.message);
    }
  };

  return (
    <div>
      <h3>Login</h3>
      <input
        placeholder="Email"
        style={{ width: "100%", marginBottom: "10px" }}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        style={{ width: "100%", marginBottom: "10px" }}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={login} style={{ width: "100%" }}>
        Login
      </button>
    </div>
  );
}   // 👈 THIS WAS MISSING

export default Login;