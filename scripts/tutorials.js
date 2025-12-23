// Tab switching
const tabBtns = document.querySelectorAll(".tab-btn")
const tabContents = document.querySelectorAll(".tab-content")

tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const tabName = btn.getAttribute("data-tab")

    // Remove active class from all tabs and contents
    tabBtns.forEach((b) => b.classList.remove("active"))
    tabContents.forEach((c) => c.classList.remove("active"))

    // Add active class to clicked tab and corresponding content
    btn.classList.add("active")
    document.getElementById(tabName).classList.add("active")
  })
})

// Animate progress bars when they come into view
const observerOptions = {
  threshold: 0.3,
  rootMargin: "0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const progressBars = entry.target.querySelectorAll(".course-progress-fill, .perf-bar div")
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

// Observe all course cards and interview cards
document.querySelectorAll(".course-card, .interview-card").forEach((card) => {
  observer.observe(card)
})
