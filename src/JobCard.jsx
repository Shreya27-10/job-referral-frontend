import { useState } from "react";
import JobApplications from "./JobApplications";

function JobCard({ job, user }) {
  const [resumeLink, setResumeLink] = useState("");
  const [message, setMessage] = useState("");
  const [result, setResult] = useState("");

  const handleApply = async () => {
    const token = localStorage.getItem("token");
    const response = await fetch(
      "http://localhost:8080/api/applications?jobId=" + job.id,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
        body: JSON.stringify({ resumeLink, message }),
      }
    );
    
    if (response.status === 403) {
    const text = await response.text();
    if (!text) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.reload();
      return;
    }

    const errorData = JSON.parse(text);
    setResult(errorData.message || "Not allowed");
    return;
  }

    const data = await response.json();

    if (response.ok) {
      setResult("Applied successfully!");
    } else {
      setResult(data.message || Object.values(data).join(", "));
    }
  };

  return (
    <div className="card">
      <h3>{job.jobTitle}</h3>
      <p>{job.companyName} - {job.location}</p>
      <p>Experience: {job.experienceRequired}</p>
      <p>{job.description}</p>
      <p>Posted by: {job.postedByName}</p>

      {user.role === "SEEKER" && (
        <div>
          <input placeholder="Resume link" value={resumeLink} onChange={(e) => setResumeLink(e.target.value)} />
          <input placeholder="Message" value={message} onChange={(e) => setMessage(e.target.value)} />
          <button onClick={handleApply}>Apply</button>
          <p>{result}</p>
        </div>
      )}

      {user.role === "EMPLOYEE" && user.id === job.postedById && (
        <JobApplications jobId={job.id} />
      )}
    </div>
  );
}

export default JobCard;