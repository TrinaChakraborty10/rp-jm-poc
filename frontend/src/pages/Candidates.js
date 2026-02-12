import React, { useEffect, useState } from "react";
import API from "../api/api";

function Candidates() {
  const [candidates, setCandidates] = useState([]);

  useEffect(() => {
    API.get("/suggested-resumes", {
      params: { job_id: 1 },
    })
      .then((res) => setCandidates(res.data))
      .catch((err) => console.error("Error fetching candidates:", err));
  }, []);

  const shortlist = async (email) => {
    try {
      await API.post("/shortlist", null, {
        params: { email, job_id: 1 },
      });
      alert("Shortlisted successfully");
    } catch (error) {
      alert("Error shortlisting candidate");
    }
  };

  if (candidates.length === 0) {
    return <p>No candidates found.</p>;
  }

  return (
    <div>
      {candidates.map((c) => (
        <div
          key={c.email}
          style={{
            border: "1px solid #ddd",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "5px",
          }}
        >
          <p><strong>Email:</strong> {c.email}</p>
          <p><strong>Skills:</strong> {c.skills}</p>

          <button
            onClick={() => shortlist(c.email)}
            style={{
              padding: "6px 12px",
              backgroundColor: "#007bff",
              color: "#fff",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Shortlist
          </button>
        </div>
      ))}
    </div>
  );
}

export default Candidates;
