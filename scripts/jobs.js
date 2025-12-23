// Sample jobs data
const jobsData = [
  {
    id: 1,
    title: "Senior Frontend Developer",
    company: "TechCorp Inc.",
    logo: "T",
    type: "Full-time",
    location: "Remote",
    city: "San Francisco, CA",
    salary: "$120k - $150k",
    description: "We're looking for an experienced frontend developer to join our growing team...",
  },
  {
    id: 2,
    title: "UX Designer",
    company: "DesignHub",
    logo: "D",
    type: "Full-time",
    location: "Hybrid",
    city: "New York, NY",
    salary: "$90k - $120k",
    description: "Join our creative team to design beautiful and intuitive user experiences...",
  },
  {
    id: 3,
    title: "Marketing Manager",
    company: "MarketPro",
    logo: "M",
    type: "Full-time",
    location: "On-site",
    city: "Austin, TX",
    salary: "$80k - $100k",
    description: "Lead our marketing initiatives and drive growth for our expanding business...",
  },
  {
    id: 4,
    title: "Data Scientist",
    company: "StartupLabs",
    logo: "S",
    type: "Full-time",
    location: "Remote",
    city: "Seattle, WA",
    salary: "$130k - $160k",
    description: "Analyze complex datasets and build ML models to drive business insights...",
  },
  {
    id: 5,
    title: "Product Manager",
    company: "CloudSystems",
    logo: "C",
    type: "Full-time",
    location: "Hybrid",
    city: "Boston, MA",
    salary: "$110k - $140k",
    description: "Drive product strategy and work with cross-functional teams to deliver value...",
  },
  {
    id: 6,
    title: "DevOps Engineer",
    company: "EnterpriseIT",
    logo: "E",
    type: "Full-time",
    location: "Remote",
    city: "Denver, CO",
    salary: "$115k - $145k",
    description: "Manage infrastructure and implement CI/CD pipelines for our cloud platform...",
  },
  {
    id: 7,
    title: "Backend Developer",
    company: "CodeCraft",
    logo: "C",
    type: "Full-time",
    location: "Remote",
    city: "Portland, OR",
    salary: "$100k - $130k",
    description: "Build scalable APIs and microservices using Node.js and Python...",
  },
  {
    id: 8,
    title: "Mobile Developer",
    company: "AppWorks",
    logo: "A",
    type: "Full-time",
    location: "Hybrid",
    city: "Los Angeles, CA",
    salary: "$105k - $135k",
    description: "Develop native iOS and Android applications with modern frameworks...",
  },
  {
    id: 9,
    title: "QA Engineer",
    company: "TestPro",
    logo: "T",
    type: "Full-time",
    location: "On-site",
    city: "Chicago, IL",
    salary: "$75k - $95k",
    description: "Ensure quality through comprehensive testing and automation strategies...",
  },
  {
    id: 10,
    title: "Security Analyst",
    company: "SecureNet",
    logo: "S",
    type: "Full-time",
    location: "Remote",
    city: "Washington, DC",
    salary: "$95k - $125k",
    description: "Protect systems and data through security analysis and incident response...",
  },
  {
    id: 11,
    title: "Full Stack Developer",
    company: "WebSolutions",
    logo: "W",
    type: "Full-time",
    location: "Remote",
    city: "Miami, FL",
    salary: "$110k - $140k",
    description: "Work on both frontend and backend to deliver complete web solutions...",
  },
  {
    id: 12,
    title: "AI Engineer",
    company: "AI Innovations",
    logo: "A",
    type: "Full-time",
    location: "Hybrid",
    city: "San Jose, CA",
    salary: "$140k - $180k",
    description: "Develop cutting-edge AI and machine learning solutions...",
  },
  {
    id: 13,
    title: "Project Manager",
    company: "GlobalTech",
    logo: "G",
    type: "Full-time",
    location: "On-site",
    city: "Atlanta, GA",
    salary: "$90k - $115k",
    description: "Lead cross-functional teams to deliver projects on time and budget...",
  },
  {
    id: 14,
    title: "UI Developer",
    company: "DesignFirst",
    logo: "D",
    type: "Full-time",
    location: "Remote",
    city: "Phoenix, AZ",
    salary: "$85k - $110k",
    description: "Create beautiful, responsive interfaces with HTML, CSS, and JavaScript...",
  },
  {
    id: 15,
    title: "Database Administrator",
    company: "DataCore",
    logo: "D",
    type: "Full-time",
    location: "Hybrid",
    city: "Dallas, TX",
    salary: "$95k - $120k",
    description: "Manage and optimize database systems for high performance...",
  },
  {
    id: 16,
    title: "Cloud Architect",
    company: "CloudFirst",
    logo: "C",
    type: "Full-time",
    location: "Remote",
    city: "Minneapolis, MN",
    salary: "$135k - $170k",
    description: "Design and implement cloud infrastructure solutions on AWS/Azure...",
  },
  {
    id: 17,
    title: "Business Analyst",
    company: "BizTech",
    logo: "B",
    type: "Full-time",
    location: "On-site",
    city: "Philadelphia, PA",
    salary: "$80k - $105k",
    description: "Analyze business needs and translate them into technical requirements...",
  },
  {
    id: 18,
    title: "Content Strategist",
    company: "ContentHub",
    logo: "C",
    type: "Full-time",
    location: "Remote",
    city: "Nashville, TN",
    salary: "$70k - $90k",
    description: "Develop content strategies that engage audiences and drive results...",
  },
  {
    id: 19,
    title: "Technical Writer",
    company: "DocuWorks",
    logo: "D",
    type: "Full-time",
    location: "Hybrid",
    city: "San Diego, CA",
    salary: "$75k - $95k",
    description: "Create clear, concise technical documentation for software products...",
  },
  {
    id: 20,
    title: "Systems Engineer",
    company: "SysCore",
    logo: "S",
    type: "Full-time",
    location: "On-site",
    city: "Houston, TX",
    salary: "$100k - $125k",
    description: "Design, implement, and maintain complex systems infrastructure...",
  },
]

// Render jobs
function renderJobs(jobs) {
  const jobsList = document.getElementById("jobsList")
  jobsList.innerHTML = ""

  jobs.forEach((job) => {
    const jobCard = document.createElement("div")
    jobCard.className = "job-card"
    jobCard.innerHTML = `
      <div class="job-header">
        <div class="company-logo">${job.logo}</div>
        <div class="job-info">
          <h3>${job.title}</h3>
          <p class="company-name">${job.company}</p>
        </div>
        <button class="bookmark-btn">⭐</button>
      </div>
      <div class="job-details">
        <span class="badge">${job.type}</span>
        <span class="badge">${job.location}</span>
      </div>
      <div class="job-meta">
        <span>📍 ${job.city}</span>
        <span>💰 ${job.salary}</span>
      </div>
      <p class="job-description">${job.description}</p>
      <button class="btn btn-secondary btn-sm">Apply Now</button>
    `
    jobsList.appendChild(jobCard)
  })
}

// Initial render
renderJobs(jobsData)

// Bookmark functionality
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("bookmark-btn")) {
    e.target.style.color = e.target.style.color === "rgb(244, 162, 97)" ? "" : "#f4a261"
  }
})
