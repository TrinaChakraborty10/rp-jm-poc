import React, { useState } from "react";
import API from "../api/api";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("candidate");

  const register = async () => {
    await API.post("/register", null, {
      params: { email, password, role },
    });
    alert("Registered successfully");
  };

  return (
    <div>
      <h3>Register</h3>
      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <select onChange={(e) => setRole(e.target.value)}>
        <option value="candidate">Candidate</option>
        <option value="recruiter">Recruiter</option>
      </select>
      <button onClick={register}>Register</button>
    </div>
  );
}

export default Register;