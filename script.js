import * as webllm from "https://esm.run/@mlc-ai/web-llm";

let engine = null;
let modelLoaded = false;

const model = "Llama-3.2-1B-Instruct-q4f16_1-MLC";
const buttons = document.querySelectorAll("button");
const chatButton = buttons[0];
async function loadAI() {
    try {
        console.log("Nexa AI is loading...");

        engine = await webllm.CreateMLCEngine(model, {
            initProgressCallback: (progress) => {
                console.log(progress.text);
            }
        });

        modelLoaded = true;
        console.log("Nexa AI is ready!");
    } catch (error) {
        console.error("Nexa AI failed to load:", error);
    }
}


chatButton.addEventListener("click", async function () {
    if (!modelLoaded) {
    await loadAI();
}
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

async function sendMessage() {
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

    try {
    const reply = await engine.chat.completions.create({
        messages: [
            {
                role: "system",
                content: "You are Nexa AI, a helpful AI assistant. Give clear and accurate answers."
            },
            {
                role: "user",
                content: userMessage.textContent
            }
        ]
    });

    const aiMessage = document.createElement("div");
    aiMessage.className = "ai-message";
    aiMessage.textContent = reply.choices[0].message.content;

    messages.appendChild(aiMessage);
    messages.scrollTop = messages.scrollHeight;

} catch (error) {
    console.error("Nexa AI error:", error);

    const errorMessage = document.createElement("div");
    errorMessage.className = "ai-message";
    errorMessage.textContent = "Sorry, I had trouble answering that.";

    messages.appendChild(errorMessage);
}
}