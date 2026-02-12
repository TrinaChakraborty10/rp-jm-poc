import React, { useState } from "react";
import API from "../api/api";

function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const login = async () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      const res = await API.post("/login", null, {
        params: { email, password },
      });

      console.log("Login response:", res.data);

      if (res.data.status === "success") {
        // THIS is the important line
        setUser(res.data.user);
      } else {
        alert("Login failed");
      }

    } catch (error) {
      if (error.response) {
        alert(error.response.data.detail || "Incorrect email or password");
      } else {
        alert("Server not responding");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h3>Login</h3>

      <input
        type="email"
        placeholder="Email"
        value={email}
        style={{ width: "100%", marginBottom: "10px" }}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        style={{ width: "100%", marginBottom: "10px" }}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={login} style={{ width: "100%" }} disabled={loading}>
        {loading ? "Logging in..." : "Login"}
      </button>
    </div>
  );
}

export default Login;
