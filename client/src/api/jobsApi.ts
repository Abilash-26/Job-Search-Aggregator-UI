import axios from "axios";

// Static mock data for demonstration (India-based, different roles/locations)
const mockJobs = [
  {
    id: '1',
    title: 'Frontend Developer',
    company: 'Tech Mahindra',
    location: 'Bangalore, India',
    salary: 1200000,
    description: 'Work on modern web apps using React.',
    logo: '',
    company_logo: '',
  },
  {
    id: '2',
    title: 'Backend Developer',
    company: 'Infosys',
    location: 'Pune, India',
    salary: 1300000,
    description: 'Develop scalable backend services in Node.js.',
    logo: '',
    company_logo: '',
  },
  {
    id: '3',
    title: 'Full Stack Engineer',
    company: 'TCS',
    location: 'Hyderabad, India',
    salary: 1400000,
    description: 'Full stack development with MERN stack.',
    logo: '',
    company_logo: '',
  },
  {
    id: '4',
    title: 'Data Scientist',
    company: 'Wipro',
    location: 'Chennai, India',
    salary: 1500000,
    description: 'Analyze data and build ML models.',
    logo: '',
    company_logo: '',
  },
  {
    id: '5',
    title: 'DevOps Engineer',
    company: 'HCL',
    location: 'Gurgaon, India',
    salary: 1350000,
    description: 'Manage CI/CD pipelines and cloud infra.',
    logo: '',
    company_logo: '',
  },
  {
    id: '6',
    title: 'Mobile App Developer',
    company: 'Zoho',
    location: 'Chennai, India',
    salary: 1250000,
    description: 'Build Android/iOS apps with Flutter.',
    logo: '',
    company_logo: '',
  },
  {
    id: '7',
    title: 'QA Engineer',
    company: 'Freshworks',
    location: 'Bangalore, India',
    salary: 1100000,
    description: 'Automate and test web/mobile apps.',
    logo: '',
    company_logo: '',
  },
  {
    id: '8',
    title: 'UI/UX Designer',
    company: 'Paytm',
    location: 'Noida, India',
    salary: 1000000,
    description: 'Design user interfaces and experiences.',
    logo: '',
    company_logo: '',
  },
  {
    id: '9',
    title: 'Cloud Architect',
    company: 'Amazon India',
    location: 'Bangalore, India',
    salary: 2000000,
    description: 'Design and manage AWS cloud solutions.',
    logo: '',
    company_logo: '',
  },
  {
    id: '10',
    title: 'Product Manager',
    company: 'Flipkart',
    location: 'Bangalore, India',
    salary: 1800000,
    description: 'Lead product development teams.',
    logo: '',
    company_logo: '',
  },
];

export const fetchJobs = async (params: any = {}) => {
  // API usage commented out for now
  // const API_URL = 'https://www.arbeitnow.com/api/job-board-api';
  // try {
  //   const { data } = await axios.get(API_URL);
  //   ...
  // } catch (error) { ... }

  // Use static mockJobs only
  let jobs = mockJobs;
  if (params.role) {
    const role = (params.role || '').toString().toLowerCase();
    jobs = jobs.filter(j => (j.title || '').toString().toLowerCase().includes(role));
  }
  if (params.location) {
    const location = (params.location || '').toString().toLowerCase();
    jobs = jobs.filter(j => (j.location || '').toString().toLowerCase().includes(location));
  }
  if (params.salary) {
    const minSalary = Number(params.salary);
    if (!isNaN(minSalary)) {
      jobs = jobs.filter(j => j.salary >= minSalary);
    }
  }
  // Pagination for mockJobs
  const pageNum = Number(params.page) || 1;
  const pageSizeNum = Number(params.pageSize) || 10;
  const start = (pageNum - 1) * pageSizeNum;
  const end = start + pageSizeNum;
  const pagedJobs = jobs.slice(start, end);
  return {
    jobs: pagedJobs,
    total: jobs.length
  };
};

