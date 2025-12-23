// Download Resume functionality
const downloadResumeBtn = document.getElementById("downloadResumeBtn")
if (downloadResumeBtn) {
  downloadResumeBtn.addEventListener("click", () => {
    // Create a sample resume text content
    const resumeContent = `
ALEXANDRA MARTINEZ
Senior Frontend Developer
San Francisco, CA | Email: alexandra.martinez@email.com
Phone: (555) 123-4567 | LinkedIn: linkedin.com/in/alexandramartinez

PROFESSIONAL SUMMARY
Passionate frontend developer with 8 years of experience building scalable web applications.
Specialized in React.js and modern JavaScript frameworks with a strong focus on creating intuitive
user experiences and writing clean, maintainable code.

TECHNICAL SKILLS
- Frontend: React.js, Vue.js, TypeScript, JavaScript, HTML5, CSS3, SASS
- Backend: Node.js, Express
- Tools: Git, Webpack, Jest, React Testing Library
- Other: REST APIs, GraphQL, Agile/Scrum, UI/UX Design

WORK EXPERIENCE

Senior Frontend Developer | TechCorp Inc. | 2021 - Present
- Lead a team of 5 developers building enterprise-scale React applications
- Architected and implemented a component library used across 10+ products
- Improved application performance by 40% through code optimization
- Mentored junior developers and conducted code reviews

Frontend Developer | StartupLabs | 2018 - 2021
- Developed responsive web applications using React and Vue.js
- Collaborated with designers to implement pixel-perfect UI components
- Integrated RESTful APIs and managed application state
- Participated in agile development processes and sprint planning

Junior Frontend Developer | WebSolutions | 2016 - 2018
- Built responsive websites using HTML, CSS, and JavaScript
- Maintained and updated existing web applications
- Learned modern frontend frameworks and best practices

EDUCATION
Bachelor of Science in Computer Science
University of California, Berkeley | 2012 - 2016

CERTIFICATIONS
- AWS Certified Developer (2023)
- React Advanced Certification - Meta (2022)
- Professional Scrum Master I - Scrum.org (2021)
    `.trim()

    // Create a Blob from the text content
    const blob = new Blob([resumeContent], { type: "text/plain" })
    const url = URL.createObjectURL(blob)

    // Create download link
    const link = document.createElement("a")
    link.href = url
    link.download = "Alexandra_Martinez_Resume.txt"
    document.body.appendChild(link)
    link.click()

    // Cleanup
    document.body.removeChild(link)
    URL.revokeObjectURL(url)

    // Show success message
    alert("Resume downloaded successfully!")
  })
}

// Edit Profile functionality
const editProfileBtn = document.getElementById("editProfileBtn")
if (editProfileBtn) {
  editProfileBtn.addEventListener("click", () => {
    // For demo purposes, show alert. In real app, would open edit modal/page
    const shouldEdit = confirm(
      "Edit Profile\n\nThis would normally open a profile editing form. Would you like to simulate editing?",
    )

    if (shouldEdit) {
      alert(
        "Profile editing functionality would allow you to:\n\n" +
          "• Update personal information\n" +
          "• Edit experience and education\n" +
          "• Modify skills and certifications\n" +
          "• Change profile photo\n" +
          "• Update availability status",
      )
    }
  })
}
