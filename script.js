const chatWindow = document.getElementById('chat-window');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const typingIndicator = document.getElementById('typing');

// CHỖ NÀY: Dán API Key của bạn vào giữa dấu ngoặc kép
const GEMINI_API_KEY = "AIzaSyAygcWyfGTo2CvSzhMhhzJwDJkQ3_S63Po";
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;

function addMessage(text, sender) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `msg ${sender}`;
    msgDiv.innerHTML = `<div class="bubble">${text}</div>`;
    chatWindow.appendChild(msgDiv);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

async function getAIResponse(prompt) {
    typingIndicator.style.display = 'block';
    chatWindow.scrollTop = chatWindow.scrollHeight;

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: `Bạn là một chuyên gia hướng nghiệp Gen Z thân thiện. 
                               Hãy tư vấn nghề nghiệp cho học sinh dựa trên câu hỏi sau. 
                               Dùng ngôn ngữ trẻ trung, có emoji, trả lời ngắn gọn: ${prompt}`
                    }]
                }]
            })
        });

        const data = await response.json();
        // Lấy nội dung phản hồi từ cấu trúc JSON của Gemini
        const aiReply = data.candidates[0].content.parts[0].text;
        
        typingIndicator.style.display = 'none';
        addMessage(aiReply, 'bot');

    } catch (error) {
        console.error("Lỗi rồi:", error);
        typingIndicator.style.display = 'none';
        addMessage("Hic, bộ não tớ đang hơi lag. Cậu thử lại sau 1 giây nhé! 😅", 'bot');
    }
}

function handleSend() {
    const text = userInput.value.trim();
    if (!text) return;

    addMessage(text, 'user');
    userInput.value = '';
    getAIResponse(text);
}

// Xử lý các nút bấm nhanh
window.quickAction = function(text) {
    addMessage(text, 'user');
    getAIResponse(text);
}

sendBtn.addEventListener('click', handleSend);
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSend();
});