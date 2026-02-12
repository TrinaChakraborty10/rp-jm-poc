import React, { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Jobs from "./pages/Jobs";
import Candidates from "./pages/Candidates";

function App() {
  const [user, setUser] = useState(null);
  const [showRegister, setShowRegister] = useState(false);
  const [proceed, setProceed] = useState(false);

  const handleLogout = () => {
    setUser(null);
    setProceed(false);
    setShowRegister(false);
  };

  const handleBack = () => {
    setProceed(false);
  };

  // ================= NOT LOGGED IN =================
  if (!user) {
    return (
      <div style={styles.centerContainer}>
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

  // ================= WELCOME SCREEN =================
  if (!proceed) {
    return (
      <div style={styles.centerContainer}>
        <div style={styles.card}>
          <h2>Welcome, {user.fname || user.email}</h2>

          <button
            style={styles.primaryButton}
            onClick={() => setProceed(true)}
          >
            Next
          </button>

          <button
            style={styles.logoutButton}
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
    );
  }

  // ================= DASHBOARD =================
  return (
    <div style={styles.appContainer}>
      
      {/* Header Bar */}
      <div style={styles.header}>
        <h3 style={{ margin: 0 }}>
          {user.role === "candidate"
            ? "Candidate Dashboard"
            : "Recruiter Dashboard"}
        </h3>

        <div>
          <button style={styles.headerButton} onClick={handleBack}>
            Back
          </button>

          <button
            style={{ ...styles.headerButton, backgroundColor: "#dc3545" }}
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div style={styles.content}>
        {user.role === "candidate" ? (
          <>
            <h2>Available Jobs</h2>
            <Jobs user={user} />
          </>
        ) : (
          <>
            <h2>Candidates</h2>
            <Candidates user={user} />
          </>
        )}
      </div>
    </div>
  );
}

const styles = {
  centerContainer: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f4f6f8",
  },

  appContainer: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#f4f6f8",
  },

  header: {
    height: "60px",
    backgroundColor: "#ffffff",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 20px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },

  content: {
    flex: 1,
    padding: "30px",
    textAlign: "center",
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

  primaryButton: {
    marginTop: "20px",
    width: "100%",
    padding: "10px",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },

  logoutButton: {
    marginTop: "15px",
    width: "100%",
    padding: "10px",
    backgroundColor: "#dc3545",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },

  headerButton: {
    marginLeft: "10px",
    padding: "6px 12px",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
};

export default App;
