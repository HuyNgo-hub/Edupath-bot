const chatWindow = document.getElementById('chat-window');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const typingIndicator = document.getElementById('typing');

// 1. CẤU HÌNH API (Key bạn vừa tạo)
const GEMINI_API_KEY = "AIzaSyAygcWyfGTo2CvSzhMhhzJwDJkQ3_S63Po"; 
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;

// 2. HÀM HIỂN THỊ TIN NHẮN
function addMessage(text, sender) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `msg ${sender}`;
    // Hỗ trợ xuống dòng cho AI
    const formattedText = text.replace(/\n/g, '<br>');
    msgDiv.innerHTML = `<div class="bubble">${formattedText}</div>`;
    chatWindow.appendChild(msgDiv);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

// 3. HÀM GỌI GEMINI AI
async function getAIResponse(prompt) {
    typingIndicator.style.display = 'block';
    
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: "Bạn là chuyên gia hướng nghiệp Gen Z. Hãy tư vấn ngắn gọn và dùng nhiều emoji: " + prompt }] }]
            })
        });

        const data = await response.json();
        
        if (data.candidates && data.candidates[0].content) {
            const aiReply = data.candidates[0].content.parts[0].text;
            typingIndicator.style.display = 'none';
            addMessage(aiReply, 'bot');
        } else {
            throw new Error("Lỗi API");
        }

    } catch (error) {
        console.error(error);
        typingIndicator.style.display = 'none';
        addMessage("Hic, lỗi kết nối rồi. Cậu thử đẩy code lên GitHub Pages là chạy được ngay nhé! 🚀", 'bot');
    }
}

// 4. SỰ KIỆN
function handleSend() {
    const text = userInput.value.trim();
    if (!text) return;
    addMessage(text, 'user');
    userInput.value = '';
    getAIResponse(text);
}

window.quickAction = function(text) {
    addMessage(text, 'user');
    getAIResponse(text);
}

sendBtn.addEventListener('click', handleSend);
userInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') handleSend(); });