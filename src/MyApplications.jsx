import { useState, useEffect } from "react";

function MyApplication() {
    const [application, setApplications] = useState([]);

    useEffect(() => {
        const token = localStorage.getItem("token");
        fetch("http://localhost:8080/api/applications/my", {
            headers: { Authorization: "Bearer " + token },
        })
            .then((response) => response.json())
            .then((data) => setApplications(data))
    }, []);

    return (
        <div>
            <h2>My Applications</h2>    
            {application.length === 0 && <p>You haven't applied to any job yet.</p>}
            {application.map((app) => (
                <div className="card" key={app.id}>
                    <h3>{app.jobTitle} - {app.companyName}</h3>
                    <p>Status: {app.status}</p>
                </div>
            ))}
        </div>
    );
}

export default MyApplication;
