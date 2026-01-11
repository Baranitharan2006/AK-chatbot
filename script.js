document.addEventListener("DOMContentLoaded", function () {
  const userInput = document.getElementById("user-input");
  const chatMessages = document.getElementById("chat-messages");
  const sendButton = document.getElementById("send-button");

  const responses = {
    hello: "Hello! How can I assist you today?",
    hi: "Hi there! What can I do for you?",
    "how are you": "I'm just a program, but I'm functioning perfectly!",
    "what is your name": "I'm a chatbot created to assist you.",
    "what can you do":
      "I can help answer your questions and provide information.",
    bye: "Goodbye! Have a great day!",
    default: "I'm not sure how to respond to that. Can you ask something else?",
  };

  function addMessage(message, isUser = false) {
    const messageDiv = document.createElement("div");
    messageDiv.classList.add(
      "message",
      isUser ? "user-message" : "bot-message"
    );
    messageDiv.textContent = message;

    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function getBotResponse(userMessage) {
    const lowerCaseMessage = userMessage.toLowerCase();

    for (const [key, value] of Object.entries(responses)) {
      if (lowerCaseMessage.includes(key)) {
        return value;
      }
    }
    return responses.default;
  }

  function sendMessage() {
    const userMessage = userInput.value.trim();
    if (!userMessage) return;

    addMessage(userMessage, true);
    userInput.value = "";

    setTimeout(() => {
      const botReply = getBotResponse(userMessage);
      addMessage(botReply, false);
    }, 500);
  }

  // ✅ Correct event listeners
  sendButton.addEventListener("click", sendMessage);

  userInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      sendMessage();
    }
  });
});
