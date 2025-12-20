import React, { useEffect, useState } from "react";
import API from "../api/api";

function Candidates() {
  const [candidates, setCandidates] = useState([]);

  useEffect(() => {
    API.get("/suggested-resumes", {
      params: { job_id: 1 },
    }).then((res) => setCandidates(res.data));
  }, []);

  const shortlist = async (email) => {
    await API.post("/shortlist", null, {
      params: { email, job_id: 1 },
    });
    alert("Shortlisted successfully");
  };

  return (
    <div>
      <h3>Candidates</h3>
      {candidates.map((c) => (
        <div key={c.email}>
          <b>{c.name}</b>
          <br />
          <button onClick={() => shortlist(c.email)}>Shortlist</button>
        </div>
      ))}
    </div>
  );
}

export default Candidates;