document.addEventListener('DOMContentLoaded', () => {
    // 1. CONNECT TO SERVER
    // This line tries to find a socket.io server running on the same address
    const socket = io();

    const messageInput = document.getElementById('message-input');
    const sendButton = document.getElementById('send-button');
    const chatMessages = document.getElementById('chat-messages');
    const template = document.getElementById('message-template');

    // --- HELPER FUNCTION: Create Bubble on Screen ---
    function createMessage(text, type) {
        if (!text) return;
        const newMessage = template.firstElementChild.cloneNode(true);
        const textElement = newMessage.querySelector('.message-bubble p');
        
        textElement.textContent = text;
        newMessage.classList.remove('received', 'sent');
        newMessage.classList.add(type);
        
        const timeElement = newMessage.querySelector('.timestamp');
        const now = new Date();
        timeElement.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        chatMessages.appendChild(newMessage);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // --- SENDING A MESSAGE ---
    function handleUserMessage() {
        const userText = messageInput.value.trim();
        if (userText === "") return;

        // 1. Show it on MY screen immediately (Optimistic UI)
        createMessage(userText, 'sent');

        // 2. Send it to the SERVER
        socket.emit('chat_message', userText);

        // 3. Clear input
        messageInput.value = "";
    }

    // --- RECEIVING A MESSAGE ---
    // Listen for the 'chat_message' event coming from the server
    socket.on('chat_message', (msg) => {
        // When we receive data, show it as a gray "received" bubble
        createMessage(msg, 'received');
    });

    // Event Listeners
    sendButton.addEventListener('click', handleUserMessage);
    messageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleUserMessage();
    });
});