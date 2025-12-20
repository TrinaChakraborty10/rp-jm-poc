import React, { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Jobs from "./pages/Jobs";
import Candidates from "./pages/Candidates";

function App() {
  const [user, setUser] = useState(null);
  const [showRegister, setShowRegister] = useState(false);

  // Not logged in
  if (!user) {
    return (
      <div style={styles.container}>
        <div style={styles.card}>
          <h1>Resume & Job Portal</h1>

          {!showRegister ? (
            <>
              <Login setUser={setUser} />
              <p style={styles.text}>
                New user?{" "}
                <span
                  style={styles.link}
                  onClick={() => setShowRegister(true)}
                >
                  Register yourself
                </span>
              </p>
            </>
          ) : (
            <>
              <Register />
              <p style={styles.text}>
                Already registered?{" "}
                <span
                  style={styles.link}
                  onClick={() => setShowRegister(false)}
                >
                  Go to Login
                </span>
              </p>
            </>
          )}
        </div>
      </div>
    );
  }

  // Logged in
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Welcome, {user.email}</h2>

        {user.role === "candidate" ? (
          <Jobs user={user} />
        ) : (
          <Candidates />
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f4f6f8",
  },
  card: {
    width: "400px",
    padding: "25px",
    backgroundColor: "#fff",
    borderRadius: "8px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  text: {
    marginTop: "15px",
    fontSize: "14px",
  },
  link: {
    color: "#007bff",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

export default App;