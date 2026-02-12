import React, { useState } from "react";
import API from "../api/api";

function Register() {
  const [fname, setFname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("candidate");
  const [loading, setLoading] = useState(false);

  const register = async () => {
    if (!fname || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const response = await API.post("/register", null, {
        params: {
          fname: fname.trim(),
          email: email.trim(),
          password: password.trim(),
          role: role,
        },
      });

      if (response.data.status === "success") {
        alert("Registered successfully 🎉");

        setFname("");
        setEmail("");
        setPassword("");
        setRole("candidate");
      } else {
        alert(response.data.message || "Registration failed");
      }

    } catch (error) {
      if (error.response) {
        alert(error.response.data.message || "Server error");
      } else {
        alert("Backend not responding");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto" }}>
      <h3>Register</h3>

      <input
        type="text"
        placeholder="Full Name"
        value={fname}
        onChange={(e) => setFname(e.target.value)}
        style={{ width: "100%", marginBottom: "10px" }}
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ width: "100%", marginBottom: "10px" }}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ width: "100%", marginBottom: "10px" }}
      />

      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        style={{ width: "100%", marginBottom: "10px" }}
      >
        <option value="candidate">Candidate</option>
        <option value="recruiter">Recruiter</option>
      </select>

      <button onClick={register} disabled={loading} style={{ width: "100%" }}>
        {loading ? "Registering..." : "Register"}
      </button>
    </div>
  );
}

export default Register;
