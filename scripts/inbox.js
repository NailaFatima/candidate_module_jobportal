// Conversation switching
const conversationItems = document.querySelectorAll(".conversation-item")
const messagesPanel = document.getElementById("messagesPanel")
const conversationsPanel = document.getElementById("conversationsPanel")
const emptyState = document.getElementById("emptyState")
const backBtn = document.getElementById("backBtn")

conversationItems.forEach((item) => {
  item.addEventListener("click", () => {
    // Remove active class from all items
    conversationItems.forEach((i) => i.classList.remove("active"))

    // Add active class to clicked item
    item.classList.add("active")

    // Remove unread badge if present
    const badge = item.querySelector(".unread-badge")
    if (badge) {
      badge.remove()
    }

    // Mobile: Show messages panel
    if (window.innerWidth <= 768) {
      conversationsPanel.classList.add("hidden")
      messagesPanel.classList.add("active")
    }

    // Hide empty state on desktop
    if (emptyState) {
      emptyState.style.display = "none"
    }
    if (messagesPanel) {
      messagesPanel.style.display = "flex"
    }
  })
})

// Back button for mobile
if (backBtn) {
  backBtn.addEventListener("click", () => {
    conversationsPanel.classList.remove("hidden")
    messagesPanel.classList.remove("active")
  })
}

// Send message
const sendBtn = document.getElementById("sendBtn")
const messageInput = document.getElementById("messageInput")
const messagesContainer = document.getElementById("messagesContainer")

if (sendBtn && messageInput) {
  const sendMessage = () => {
    const text = messageInput.value.trim()

    if (text) {
      // Create new message element
      const messageGroup = document.createElement("div")
      messageGroup.className = "message-group sent"

      const message = document.createElement("div")
      message.className = "message sent"

      const messageContent = document.createElement("div")
      messageContent.className = "message-content"

      const p = document.createElement("p")
      p.textContent = text

      const time = document.createElement("span")
      time.className = "message-time"
      const now = new Date()
      time.textContent = now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })

      messageContent.appendChild(p)
      message.appendChild(messageContent)
      message.appendChild(time)
      messageGroup.appendChild(message)

      // Add to messages container (before typing indicator)
      const typingIndicator = messagesContainer.querySelector(".typing-indicator")
      if (typingIndicator) {
        messagesContainer.insertBefore(messageGroup, typingIndicator)
      } else {
        messagesContainer.appendChild(messageGroup)
      }

      // Clear input
      messageInput.value = ""

      // Scroll to bottom
      messagesContainer.scrollTop = messagesContainer.scrollHeight
    }
  }

  sendBtn.addEventListener("click", sendMessage)

  messageInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  })
}

// Auto-scroll messages to bottom on load
if (messagesContainer) {
  messagesContainer.scrollTop = messagesContainer.scrollHeight
}

const composeBtn = document.getElementById("composeBtn")
if (composeBtn) {
  composeBtn.addEventListener("click", () => {
    const recipient = prompt("Enter recipient name or company:")
    if (recipient) {
      const subject = prompt("Enter message subject:")
      if (subject) {
        const message = prompt("Enter your message:")
        if (message) {
          alert(`Message sent to ${recipient}!\n\nSubject: ${subject}\n\nYour message has been delivered.`)
        }
      }
    }
  })
}

const attachmentBtn = document.querySelector(".attachment-btn")
if (attachmentBtn) {
  // Create file input for attachments
  const fileInput = document.createElement("input")
  fileInput.type = "file"
  fileInput.multiple = true
  fileInput.accept = ".pdf,.doc,.docx,.jpg,.jpeg,.png"
  fileInput.style.display = "none"
  document.body.appendChild(fileInput)

  attachmentBtn.addEventListener("click", () => {
    fileInput.click()
  })

  fileInput.addEventListener("change", (e) => {
    const files = Array.from(e.target.files)
    if (files.length > 0) {
      const fileNames = files.map((f) => f.name).join(", ")
      const shouldAttach = confirm(`Attach these files?\n\n${fileNames}`)

      if (shouldAttach) {
        // Store files temporarily (in real app, would upload to server)
        const totalSize = files.reduce((sum, f) => sum + f.size, 0)
        alert(
          `${files.length} file(s) attached successfully!\n\n` +
            `Total size: ${(totalSize / 1024).toFixed(2)} KB\n\n` +
            `Files will be sent with your next message.`,
        )
      }

      fileInput.value = ""
    }
  })
}

conversationItems.forEach((item) => {
  const deleteBtn = document.createElement("button")
  deleteBtn.textContent = "×"
  deleteBtn.className = "delete-conversation-btn"
  deleteBtn.title = "Delete conversation"

  item.addEventListener("mouseenter", () => {
    if (!item.querySelector(".delete-conversation-btn")) {
      item.querySelector(".conversation-content").appendChild(deleteBtn)
    }
  })

  deleteBtn.addEventListener("click", (e) => {
    e.stopPropagation()
    const shouldDelete = confirm("Are you sure you want to delete this conversation?")
    if (shouldDelete) {
      item.remove()
      if (item.classList.contains("active")) {
        if (emptyState) {
          emptyState.style.display = "flex"
        }
        if (messagesPanel) {
          messagesPanel.style.display = "none"
        }
      }
    }
  })
})
