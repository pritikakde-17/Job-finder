import React, { useState } from 'react';
import './App.css';

function App() {
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('');
  const [jobs, setJobs] = useState([]);

  const searchJobs = async () => {
    const res = await fetch(`/api/jobs?query=${query}&location=${location}`);
    const data = await res.json();
    setJobs(data.results || []);
  };

  return (
    <div className="App">
      <h1>Job Finder</h1>
      <div className="search-box">
        <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Job title" />
        <input value={location} onChange={e => setLocation(e.target.value)} placeholder="Location" />
        <button onClick={searchJobs}>Search</button>
      </div>
      <div className="results">
        {jobs.map((job, i) => (
          <div key={i} className="job-card">
            <h3>{job.title}</h3>
            <p>{job.company.display_name}</p>
            <p>{job.location.display_name}</p>
            <a href={job.redirect_url} target="_blank" rel="noreferrer">Apply</a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
