import { useState, useEffect } from "react";

function JobApplications({ jobId }) {
  const [applications, setApplications] = useState([]);
  const token = localStorage.getItem("token");

  const loadApplications = () => {
    fetch("http://localhost:8080/api/applications/job/" + jobId, {
      headers: { Authorization: "Bearer " + token },
    })
      .then((response) => response.json())
      .then((data) => setApplications(data));
  };

  useEffect(() => {
    loadApplications();
  }, []);

  const updateStatus = async (applicationId, status) => {
    await fetch(
      "http://localhost:8080/api/applications/" + applicationId + "/status?status=" + status,
      {
        method: "PUT",
        headers: { Authorization: "Bearer " + token },
      }
    );
    loadApplications();
  };

  return (
    <div>
      <h4>Applications received</h4>
      {applications.length === 0 && <p>No applications yet.</p>}
      {applications.map((app) => (
        <div key={app.id}>
          <p>{app.seekerName} - Status: {app.status}</p>
          <p>Resume: <a href={app.resumeLink} target="_blank" rel="noreferrer">{app.resumeLink}</a></p>
          <p>Message: {app.message}</p>
          <button onClick={() => updateStatus(app.id, "ACCEPTED")}>Accept</button>
          <button onClick={() => updateStatus(app.id, "REJECTED")}>Reject</button>
        </div>
      ))}
    </div>
  );
}

export default JobApplications;