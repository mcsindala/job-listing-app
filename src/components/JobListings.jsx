import React, { useState, useEffect } from 'react';
// import jobs from '../jobs.json';
import JobListingCard from './JobListingCard';
import Spinner from './Spinner';

const JobListings = ({ isHome = false }) => {
  // const jobListings = isHome ? jobs.slice(0, 3) : jobs;

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      const apiUrl = 'api/jobs';
      try {
        const res = await fetch(apiUrl); // Wait for response from the server
        const jobs = await res.json(); // Fetch all the jobs from the server

        const finalJobs = isHome ? jobs.slice(0, 3) : jobs;
        // If the url changes to homepage or isHome is set to true, then slice all jobs fetched to only three OR Limit the number of jobs fetched to three if its HomePage ELSE display all the jobs

        setJobs(finalJobs); // Display all the jobs because by default this is the Jobs page
      } catch (error) {
        console.log('Error fetching data', error);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, [isHome]);

  return (
    <section className="bg-blue-50 px-4 py-10">
      <div className="container-xl lg:container m-auto">
        <h2 className="text-3xl font-bold text-indigo-500 mb-6 text-center">
          {isHome ? 'Recent Jobs' : 'Browse Jobs'}
        </h2>
        {loading ? (
          <Spinner loading={loading} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {jobs.map((job) => (
              <JobListingCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default JobListings;
