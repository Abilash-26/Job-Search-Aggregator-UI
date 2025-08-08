
import React, { useState, useEffect } from "react";
import { useJobs } from "../hooks/useJobs";
import JobCard from "../components/JobCard";
import JobFilters from "../components/JobFilters";
import Pagination from "../components/Pagination";
import ThemeToggle from "../components/ThemeToggle";
import { useDebouncedValue } from "../hooks/useDebouncedValue";

const PAGE_SIZE = 10;

const Home = () => {
  const [filters, setFilters] = useState({ role: "", location: "", salary: "" });
  const [page, setPage] = useState(1);
  // Debounce all filters
  const debouncedRole = useDebouncedValue(filters.role, 400);
  const debouncedLocation = useDebouncedValue(filters.location, 400);
  const debouncedSalary = useDebouncedValue(filters.salary, 400);
  const debouncedFilters = { ...filters, role: debouncedRole, location: debouncedLocation, salary: debouncedSalary };
  const { jobs, loading, total } = useJobs(debouncedFilters, page);

  // Move ThemeToggle to header
  useEffect(() => {
    const header = document.querySelector('.navbar .d-flex');
    if (header && !header.querySelector('.theme-toggle-btn')) {
      const mount = document.createElement('span');
      mount.className = 'theme-toggle-btn';
      header.appendChild(mount);
      // @ts-ignore
      window.__themeToggleMount = mount;
    }
    return () => {
      // @ts-ignore
      if (window.__themeToggleMount) window.__themeToggleMount.remove();
    };
  }, []);

  useEffect(() => {
    // @ts-ignore
    if (window.__themeToggleMount) {
      // @ts-ignore
      window.__themeToggleMount.innerHTML = '';
      // @ts-ignore
      window.ReactDOM && window.ReactDOM.render(<ThemeToggle />, window.__themeToggleMount);
    }
  });

  return (
    <>
      <JobFilters filters={filters} setFilters={setFilters} />
      {loading ? <div className="text-center py-5">Loading...</div> : jobs.map((job: any) => <JobCard key={job.id} job={job} />)}
      <Pagination page={page} setPage={setPage} total={total} pageSize={PAGE_SIZE} />
    </>
  );
};

export default Home;
