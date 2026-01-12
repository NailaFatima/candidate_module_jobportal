const conversationItems = document.querySelectorAll(".conversation-item")
const messagesPanel = document.getElementById("messagesPanel")
const conversationsPanel = document.getElementById("conversationsPanel")
const emptyState = document.getElementById("emptyState")
const backBtn = document.getElementById("backBtn")
const messagesContainer = document.getElementById("messagesContainer")
const sendBtn = document.getElementById("sendBtn")
const messageInput = document.getElementById("messageInput")
const conversationsList = document.getElementById("conversationsList")

/* Scroll to bottom */
function scrollToBottom() {
  messagesContainer.scrollTop = messagesContainer.scrollHeight
}

/* Conversation click */
conversationItems.forEach((item) => {
  item.addEventListener("click", () => {
    conversationItems.forEach((i) => i.classList.remove("active"))
    item.classList.add("active")

    const badge = item.querySelector(".unread-badge")
    if (badge) badge.remove()

    if (window.innerWidth <= 768) {
      conversationsPanel.classList.add("hidden")
      messagesPanel.classList.add("active")
    }

    if (emptyState) emptyState.style.display = "none"
    messagesPanel.style.display = "flex"

    scrollToBottom()
  })

  /* Delete conversation */
  const deleteBtn = document.createElement("button")
  deleteBtn.textContent = "×"
  deleteBtn.className = "delete-conversation-btn"
  deleteBtn.title = "Delete conversation"

  item.appendChild(deleteBtn)

  deleteBtn.addEventListener("click", (e) => {
    e.stopPropagation()
    if (confirm("Delete this conversation?")) {
      item.remove()
      messagesPanel.style.display = "none"
      emptyState.style.display = "flex"
    }
  })
})

/* Back button (mobile) */
if (backBtn) {
  backBtn.addEventListener("click", () => {
    conversationsPanel.classList.remove("hidden")
    messagesPanel.classList.remove("active")
  })
}

/* Send Message */
if (sendBtn && messageInput) {
  const sendMessage = () => {
    const text = messageInput.value.trim()
    if (!text) return

    const messageGroup = document.createElement("div")
    messageGroup.className = "message-group sent"

    const message = document.createElement("div")
    message.className = "message sent"

    const content = document.createElement("div")
    content.className = "message-content"
    content.innerHTML = `<p>${text}</p>`

    const time = document.createElement("span")
    time.className = "message-time"
    time.textContent = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    })

    message.append(content, time)
    messageGroup.appendChild(message)
    messagesContainer.appendChild(messageGroup)

    messageInput.value = ""
    scrollToBottom()

    /* Move conversation to top */
    const activeConversation = document.querySelector(".conversation-item.active")
    if (activeConversation) {
      conversationsList.prepend(activeConversation)
    }
  }

  sendBtn.addEventListener("click", sendMessage)
  messageInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  })
}

/* Auto scroll on load */
window.addEventListener("load", scrollToBottom)
