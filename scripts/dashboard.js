// Animate circular progress on load
window.addEventListener("load", () => {
  const circle = document.querySelector(".circle")
  if (circle) {
    setTimeout(() => {
      circle.style.strokeDasharray = "85, 100"
    }, 100)
  }
})

// Animate progress bars when they come into view
const observerOptions = {
  threshold: 0.5,
  rootMargin: "0px 0px -100px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const progressBars = entry.target.querySelectorAll(".progress-fill, .course-progress-fill")
      progressBars.forEach((bar) => {
        const width = bar.style.width
        bar.style.width = "0%"
        setTimeout(() => {
          bar.style.width = width
        }, 100)
      })
      observer.unobserve(entry.target)
    }
  })
}, observerOptions)

// Observe all dashboard cards
document.querySelectorAll(".dashboard-card").forEach((card) => {
  observer.observe(card)
})

const updateResumeBtn = document.getElementById("updateResumeBtn")
const dashboardResumeInput = document.getElementById("dashboardResumeInput")

if (updateResumeBtn && dashboardResumeInput) {
  updateResumeBtn.addEventListener("click", () => {
    dashboardResumeInput.click()
  })

  dashboardResumeInput.addEventListener("change", (e) => {
    const file = e.target.files[0]
    if (file) {
      // Validate file type
      const validTypes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ]
      if (!validTypes.includes(file.type)) {
        alert("Please upload a PDF or Word document")
        return
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert("File size must be less than 5MB")
        return
      }

      // Update UI
      const uploadFilename = document.querySelector(".upload-filename")
      const uploadDate = document.querySelector(".upload-date")

      if (uploadFilename) {
        uploadFilename.textContent = file.name
      }

      if (uploadDate) {
        const now = new Date()
        uploadDate.textContent = `Last updated: ${now.toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        })}`
      }

      alert(
        `Resume "${file.name}" uploaded successfully!\n\nFile size: ${(file.size / 1024).toFixed(2)} KB\n\nYour dashboard has been updated.`,
      )

      // Reset input
      dashboardResumeInput.value = ""
    }
  })
}
