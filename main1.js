const chatBox = document.getElementById('chatBox');
const input = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');

// Load messages from localStorage
let messages = JSON.parse(localStorage.getItem('chatMessages')) || [];

function renderMessages() {
    chatBox.innerHTML = '';
    messages.forEach(msg => {
        const div = document.createElement('div');
        div.classList.add('message', msg.type);
        div.innerHTML = `
    ${msg.text}
    <div class="timestamp">${msg.time}</div>
    `;
        chatBox.appendChild(div);
    });
    chatBox.scrollTop = chatBox.scrollHeight;
}

function addMessage(text, type) {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const message = { text, type, time };
    messages.push(message);
    localStorage.setItem('chatMessages', JSON.stringify(messages));
    renderMessages();
}

sendBtn.addEventListener('click', () => {
    const text = input.value.trim();
    if (text === '') return;
    addMessage(text, 'sent');
    input.value = '';

    // Simulate reply
    setTimeout(() => {
        addMessage('Received: ' + text, 'received');
    }, 1000);
});

input.addEventListener('keypress', e => {
    if (e.key === 'Enter') sendBtn.click();
});

// Initial render
renderMessages();
