import { useState } from "react";

function PostJob({ onPosted }) {
  const [companyName, setCompanyName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [location, setLocation] = useState("");
  const [experienceRequired, setExperienceRequired] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    const response = await fetch("http://localhost:8080/api/jobs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      body: JSON.stringify({ companyName, jobTitle, location, experienceRequired, description }),
    });
    const data = await response.json();
    if (response.ok) {
      setMessage("Job posted!");
      setCompanyName("");
      setJobTitle("");
      setLocation("");
      setExperienceRequired("");
      setDescription("");
      onPosted();
    } else {
      setMessage(data.message || Object.values(data).join(", "));
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Post a Job</h2>
      <input placeholder="Company" value={companyName} onChange={(e) => setCompanyName(e.target.value)} />
      <input placeholder="Job title" value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} />
      <input placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} />
      <input placeholder="Experience (e.g. 0-2 years)" value={experienceRequired} onChange={(e) => setExperienceRequired(e.target.value)} />
      <input placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
      <button type="submit">Post Job</button>
      <p>{message}</p>
    </form>
  );
}

export default PostJob;