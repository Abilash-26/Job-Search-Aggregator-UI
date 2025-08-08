import { useState, useEffect } from "react";
import { fetchJobs } from "../api/jobsApi";

export const useJobs = (filters: any, page: number) => {
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    setLoading(true);
    fetchJobs({ ...filters, page })
      .then((res) => {
        setJobs(res.jobs);
        setTotal(res.total);
      })
      .finally(() => setLoading(false));
  }, [JSON.stringify(filters), page]);

  return { jobs, loading, total };
};
