// Mobile Navigation Toggle
const mobileToggle = document.getElementById("mobileToggle")
const navLinks = document.getElementById("navLinks")

if (mobileToggle && navLinks) {
  mobileToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active")
  })

  // Close mobile menu when clicking a link
  const links = navLinks.querySelectorAll("a")
  links.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active")
    })
  })
}

// Sticky Navbar
const navbar = document.getElementById("navbar")
let lastScroll = 0

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset

  if (currentScroll <= 0) {
    navbar.style.boxShadow = "0 2px 4px rgba(0,0,0,0.1)"
  } else {
    navbar.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)"
  }

  lastScroll = currentScroll
})

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Bookmark Jobs
document.querySelectorAll(".bookmark-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    if (this.textContent === "⭐") {
      this.textContent = "⭐"
      this.style.color = "#f4a261"
    } else {
      this.textContent = "⭐"
      this.style.color = ""
    }
  })
})

const uploadResumeBtn = document.getElementById("uploadResumeBtn")
const resumeFileInput = document.getElementById("resumeFileInput")

if (uploadResumeBtn && resumeFileInput) {
  uploadResumeBtn.addEventListener("click", () => {
    resumeFileInput.click()
  })

  resumeFileInput.addEventListener("change", (e) => {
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

      // Simulate upload
      alert(
        `Resume "${file.name}" uploaded successfully!\n\nFile size: ${(file.size / 1024).toFixed(2)} KB\n\nYour profile has been updated.`,
      )

      // Reset input
      resumeFileInput.value = ""
    }
  })
}

const companiesSlider = document.getElementById("companiesSlider")
const companiesPrev = document.getElementById("companiesPrev")
const companiesNext = document.getElementById("companiesNext")

if (companiesSlider && companiesPrev && companiesNext) {
  const scrollAmount = 0
  const scrollStep = 300

  companiesNext.addEventListener("click", () => {
    companiesSlider.scrollBy({ left: scrollStep, behavior: "smooth" })
  })

  companiesPrev.addEventListener("click", () => {
    companiesSlider.scrollBy({ left: -scrollStep, behavior: "smooth" })
  })

  // Auto-scroll carousel
  let autoScrollInterval = setInterval(() => {
    if (companiesSlider.scrollLeft >= companiesSlider.scrollWidth - companiesSlider.clientWidth) {
      companiesSlider.scrollTo({ left: 0, behavior: "smooth" })
    } else {
      companiesSlider.scrollBy({ left: scrollStep, behavior: "smooth" })
    }
  }, 3000)

  // Pause auto-scroll on hover
  companiesSlider.addEventListener("mouseenter", () => {
    clearInterval(autoScrollInterval)
  })

  companiesSlider.addEventListener("mouseleave", () => {
    autoScrollInterval = setInterval(() => {
      if (companiesSlider.scrollLeft >= companiesSlider.scrollWidth - companiesSlider.clientWidth) {
        companiesSlider.scrollTo({ left: 0, behavior: "smooth" })
      } else {
        companiesSlider.scrollBy({ left: scrollStep, behavior: "smooth" })
      }
    }, 3000)
  })
}
