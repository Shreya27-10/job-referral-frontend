import { useState, useEffect } from "react";
import JobCard from "./JobCard";
import PostJob from "./PostJob";

function JobList({ user }) {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    const loadJobs = () => {
        fetch("http://localhost:8080/api/jobs")
            .then((response) => response.json())
            .then((data) => {
                setJobs(data);
                setLoading(false);
            });
    };
    
    useEffect(() => {
        loadJobs();
    }, []);

    
    return (
        
        <div>
            {user.role === "EMPLOYEE" && <PostJob onPosted={loadJobs} />}
            <h2>Available Jobs</h2>
            {loading && <p>Loading jobs...</p>}
            {!loading && jobs.length === 0 && <p>No jobs yet.</p>}
            {jobs.map((job) => (
                <JobCard key={job.id} job={job} user={user} />
            ))}
        </div>
    );
}

export default JobList;