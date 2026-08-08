const buttons = document.querySelectorAll("button");
const chatButton = buttons[0];

chatButton.addEventListener("click", function () {
    const existingChat = document.querySelector(".chat-window");

    if (existingChat) {
        existingChat.remove();
        return;
    }

    const chatWindow = document.createElement("div");
    chatWindow.className = "chat-window";

    chatWindow.innerHTML = `
        <div class="chat-header">
            <h3>💬 Nexa AI Chat</h3>
            <span class="status">● Online</span>
        </div>

        <div class="chat-messages" id="chatMessages">
            <div class="ai-message">
                Hi! I'm Nexa AI. What can I help you with?
            </div>
        </div>

        <div class="chat-input">
            <input 
                type="text" 
                id="messageInput" 
                placeholder="Ask Nexa anything..."
            >
            <button id="sendButton">Send</button>
        </div>
    `;

    document.body.appendChild(chatWindow);

    const sendButton = document.getElementById("sendButton");
    const messageInput = document.getElementById("messageInput");

    sendButton.addEventListener("click", sendMessage);

    messageInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            sendMessage();
        }
    });
});

function sendMessage() {
    const input = document.getElementById("messageInput");
    const messages = document.getElementById("chatMessages");

    if (!input || input.value.trim() === "") {
        return;
    }

    const userMessage = document.createElement("div");
    userMessage.className = "user-message";
    userMessage.textContent = input.value;

    messages.appendChild(userMessage);

    input.value = "";

    messages.scrollTop = messages.scrollHeight;
}