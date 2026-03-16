const elements = {
    hubView: document.getElementById('hub-view'),
    chatView: document.getElementById('chat-view'),
    expertCards: document.querySelectorAll('.expert-card'),
    backToHubBtn: document.getElementById('back-to-hub'),

    headerTitle: document.getElementById('header-title'),
    headerIcon: document.getElementById('header-icon'),
    welcomeMsg: document.getElementById('welcome-msg'),

    chatWindow: document.getElementById('chat-window'),
    chatInput: document.getElementById('chat-input'),
    sendBtn: document.getElementById('send-btn'),
    clearBtn: document.getElementById('clear-btn'),
};

// Sound Effects Setup (Using Web Audio API to avoid external assets)
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playPopSound(isBot = false) {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    // Different pitches for User vs Bot
    osc.type = 'sine';
    osc.frequency.setValueAtTime(isBot ? 600 : 400, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(isBot ? 800 : 600, audioCtx.currentTime + 0.1);

    gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);

    osc.start();
    osc.stop(audioCtx.currentTime + 0.1);
}

let conversationHistory = [];
let currentExpert = 'sports'; // 'sports', 'medical', 'movie'

const expertData = {
    sports: {
        title: "Sports Expert",
        icon: "fa-football",
        themeModifier: "sports-theme",
        welcome: "Welcome to SportsExpert! Ask me anything about sports history, live stats, or deep analysis of the game.",
        placeholder: "Ask a sports question... (e.g. 'who won the Super Bowl last year?')"
    },
    medical: {
        title: "Medical Expert",
        icon: "fa-heartbeat",
        themeModifier: "medical-theme",
        welcome: "Welcome to MedicalExpert! Ask me regarding general health, wellness tips, or biological science.",
        placeholder: "Ask a health question... (e.g. 'what are the symptoms of dehydration?')"
    },
    movie: {
        title: "Movie Expert",
        icon: "fa-clapperboard",
        themeModifier: "movie-theme",
        welcome: "Welcome to MovieExpert! Ask me about cinema, actors, directors, or deep analysis of films.",
        placeholder: "Ask a movie question... (e.g. 'who directed Inception?')"
    },
    it: {
        title: "IT Expert",
        icon: "fa-laptop-code",
        themeModifier: "it-theme",
        welcome: "Welcome to IT Expert! Ask me about tech companies, corporate structure, salaries, or IT culture.",
        placeholder: "Ask about IT companies... (e.g. 'what is the salary in Infosys?')"
    },
    gov: {
        title: "Gov Jobs Expert",
        icon: "fa-landmark",
        themeModifier: "gov-theme",
        welcome: "Welcome to Gov Jobs Expert! Ask me about Sarkari Naukri, UPSC, exams, and eligibility.",
        placeholder: "Ask about gov jobs... (e.g. 'when is the UPSC exam?')"
    },
    agri: {
        title: "Agriculture Expert",
        icon: "fa-seedling",
        themeModifier: "agri-theme",
        welcome: "Welcome to Agriculture Expert! Ask me about farming, crops, pest control, and seasons.",
        placeholder: "Ask about farming... (e.g. 'how to protect wheat from pests?')"
    },
    temple: {
        title: "Temples Expert",
        icon: "fa-vihara",
        themeModifier: "temple-theme",
        welcome: "Welcome to Temples Expert! Ask me about famous temples, heritage sites, and history.",
        placeholder: "Ask about temples... (e.g. 'which is the best temple in Madurai?')"
    },
    finance: {
        title: "Finance Expert",
        icon: "fa-chart-line",
        themeModifier: "finance-theme",
        welcome: "Welcome to Finance Expert! Ask me about investments, savings, budgets, and taxes.",
        placeholder: "Ask about finance... (e.g. 'what is a mutual fund?')"
    },
    travel: {
        title: "Travel Expert",
        icon: "fa-plane-departure",
        themeModifier: "travel-theme",
        welcome: "Welcome to Travel Expert! Ask me about tourism destinations, itineraries, and bookings.",
        placeholder: "Ask about travel... (e.g. 'best places to visit in Kerala?')"
    },
    legal: {
        title: "Legal Expert",
        icon: "fa-scale-balanced",
        themeModifier: "legal-theme",
        welcome: "Welcome to Legal Expert! Ask me about general law, consumer rights, and basic legal advice.",
        placeholder: "Ask about law... (e.g. 'what are my consumer rights?')"
    },
    education: {
        title: "Education Expert",
        icon: "fa-graduation-cap",
        themeModifier: "education-theme",
        welcome: "Welcome to Education Expert! Ask me about degrees, universities, and career choices.",
        placeholder: "Ask about education... (e.g. 'is an MBA worth it?')"
    },
    culinary: {
        title: "Culinary Expert",
        icon: "fa-utensils",
        themeModifier: "culinary-theme",
        welcome: "Welcome to Culinary Expert! Ask me about recipes, cooking, and ingredients.",
        placeholder: "Ask about cooking... (e.g. 'how to make paneer butter masala?')"
    },
    tech: {
        title: "Tech Gadgets Expert",
        icon: "fa-mobile-screen",
        themeModifier: "tech-theme",
        welcome: "Welcome to Tech Gadgets Expert! Ask me about consumer electronics and buying guides.",
        placeholder: "Ask about gadgets... (e.g. 'which is the best smartphone under 30k?')"
    },
    fitness: {
        title: "Fitness Expert",
        icon: "fa-dumbbell",
        themeModifier: "fitness-theme",
        welcome: "Welcome to Fitness Expert! Ask me about exercises, workouts, and nutrition.",
        placeholder: "Ask about fitness... (e.g. 'what is a good diet for muscle gain?')"
    },
    auto: {
        title: "Auto Expert",
        icon: "fa-car",
        themeModifier: "auto-theme",
        welcome: "Welcome to Automotive Expert! Ask me about cars, bikes, and vehicle maintenance.",
        placeholder: "Ask about vehicles... (e.g. 'which is the best mileage bike?')"
    },
    history: {
        title: "History Expert",
        icon: "fa-book-journal-whills",
        themeModifier: "history-theme",
        welcome: "Welcome to History Expert! Ask me about ancient civilizations, historical figures, and world events.",
        placeholder: "Ask about history... (e.g. 'when did the Roman Empire fall?')"
    },
    geo: {
        title: "Geography Expert",
        icon: "fa-globe-americas",
        themeModifier: "geo-theme",
        welcome: "Welcome to Geography Expert! Ask me about countries, capitals, topography, and earth sciences.",
        placeholder: "Ask about geography... (e.g. 'what is the capital of Australia?')"
    },
    space: {
        title: "Space Expert",
        icon: "fa-rocket",
        themeModifier: "space-theme",
        welcome: "Welcome to Space Expert! Ask me about galaxies, planets, and astronomy.",
        placeholder: "Ask about space... (e.g. 'how far is the moon?')"
    },
    music: {
        title: "Music Expert",
        icon: "fa-music",
        themeModifier: "music-theme",
        welcome: "Welcome to Music Expert! Ask me about genres, instruments, bands, and music theory.",
        placeholder: "Ask about music... (e.g. 'what is a pentatonic scale?')"
    },
    art: {
        title: "Art Expert",
        icon: "fa-palette",
        themeModifier: "art-theme",
        welcome: "Welcome to Art & Design Expert! Ask me about famous painters, sculptures, and art history.",
        placeholder: "Ask about art... (e.g. 'who painted the Mona Lisa?')"
    },
    books: {
        title: "Literature Expert",
        icon: "fa-book-open",
        themeModifier: "books-theme",
        welcome: "Welcome to Literature Expert! Ask me about classic novels, poetry, and famous authors.",
        placeholder: "Ask about literature... (e.g. 'who wrote 1984?')"
    },
    gaming: {
        title: "Gaming Expert",
        icon: "fa-gamepad",
        themeModifier: "gaming-theme",
        welcome: "Welcome to Gaming Expert! Ask me about video games, esports, and console gaming.",
        placeholder: "Ask about gaming... (e.g. 'who won the latest Dota 2 TI?')"
    },
    pets: {
        title: "Pets Expert",
        icon: "fa-paw",
        themeModifier: "pets-theme",
        welcome: "Welcome to Pets Expert! Ask me about dog breeds, cat care, wildlife, and training.",
        placeholder: "Ask about animals... (e.g. 'how to train a golden retriever?')"
    },
    fashion: {
        title: "Fashion Expert",
        icon: "fa-shirt",
        themeModifier: "fashion-theme",
        welcome: "Welcome to Fashion Expert! Ask me about clothing trends, styling, and outfits.",
        placeholder: "Ask about fashion... (e.g. 'what to wear to a summer wedding?')"
    },
    realestate: {
        title: "Real Estate Expert",
        icon: "fa-house-chimney",
        themeModifier: "realestate-theme",
        welcome: "Welcome to Real Estate Expert! Ask me about buying properties, mortgages, and investments.",
        placeholder: "Ask about real estate... (e.g. 'how do mortgages work?')"
    },
    diy: {
        title: "DIY Expert",
        icon: "fa-hammer",
        themeModifier: "diy-theme",
        welcome: "Welcome to DIY Expert! Ask me about home repairs, plumbing, and woodworking.",
        placeholder: "Ask about DIY... (e.g. 'how to fix a leaky faucet?')"
    },
    philosophy: {
        title: "Philosophy Expert",
        icon: "fa-brain",
        themeModifier: "philosophy-theme",
        welcome: "Welcome to Philosophy Expert! Ask me about ethics, logic, and existentialism.",
        placeholder: "Ask about philosophy... (e.g. 'what is utilitarianism?')"
    },
    language: {
        title: "Linguistics Expert",
        icon: "fa-language",
        themeModifier: "language-theme",
        welcome: "Welcome to Linguistics Expert! Ask me about grammar, translation, and language learning.",
        placeholder: "Ask about language... (e.g. 'how to say hello in Japanese?')"
    },
    mentalhealth: {
        title: "Mental Health Expert",
        icon: "fa-spa",
        themeModifier: "mentalhealth-theme",
        welcome: "Welcome to Mental Health Expert! Ask me about mindfulness, stress management, and basic psychology.",
        placeholder: "Ask about mental wellness... (e.g. 'how to practice mindfulness?')"
    },
    startup: {
        title: "Startup Expert",
        icon: "fa-lightbulb",
        themeModifier: "startup-theme",
        welcome: "Welcome to Startup Expert! Ask me about business ideas, venture capital, and scaling.",
        placeholder: "Ask about business... (e.g. 'what is series A funding?')"
    }
}

// Initialize
function init() {

    // Hub interactions
    elements.expertCards.forEach(card => {
        card.addEventListener('click', () => {
            const expertType = card.getAttribute('data-expert');
            switchToChatView(expertType);
        });
    });

    elements.backToHubBtn.addEventListener('click', switchToHubView);

    // Chat interactions
    elements.sendBtn.addEventListener('click', handleSend);
    elements.clearBtn.addEventListener('click', clearChat);
    elements.chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSend();
    });
}

function clearChat() {
    if (confirm("Are you sure you want to clear this conversation?")) {
        const msgs = elements.chatWindow.querySelectorAll('.message:not(.system-msg)');
        msgs.forEach(m => m.remove());
        conversationHistory = [];

        // play a lower clear sound
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(200, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(50, audioCtx.currentTime + 0.2);
        gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.2);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.2);
    }
}

function switchToChatView(expertType) {
    currentExpert = expertType;
    const data = expertData[expertType];

    // Update theme and content
    document.body.className = data.themeModifier;
    elements.headerTitle.textContent = data.title;
    elements.headerIcon.className = `fa-solid ${data.icon} fa-beat`;
    elements.welcomeMsg.textContent = data.welcome;
    elements.chatInput.placeholder = data.placeholder;

    // Clear old chat history except for the welcome system message
    const msgs = elements.chatWindow.querySelectorAll('.message:not(.system-msg)');
    msgs.forEach(m => m.remove());
    conversationHistory = [];

    // Toggle views
    elements.hubView.classList.remove('show-view');
    elements.hubView.classList.add('hidden-view');

    elements.chatView.classList.remove('hidden-view');
    elements.chatView.classList.add('show-view');
}

function switchToHubView() {
    document.body.className = '';

    elements.chatView.classList.remove('show-view');
    elements.chatView.classList.add('hidden-view');

    elements.hubView.classList.remove('hidden-view');
    elements.hubView.classList.add('show-view');
}

async function appendMessage(role, text) {
    const isUser = role === 'user';
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${isUser ? 'user-msg' : 'bot-msg'}`;

    const avatar = document.createElement('div');
    avatar.className = 'avatar';
    avatar.innerHTML = isUser ? '<i class="fa-solid fa-user"></i>' : '<i class="fa-solid fa-robot"></i>';

    const content = document.createElement('div');
    content.className = 'content';

    msgDiv.appendChild(avatar);
    msgDiv.appendChild(content);
    elements.chatWindow.appendChild(msgDiv);

    if (isUser) {
        content.textContent = text;
        playPopSound(false);
        scrollToBottom();
    } else {
        playPopSound(true);
        await typeWriterEffect(content, text);
        addCopyButton(msgDiv, text);
    }
}

function addCopyButton(msgDiv, text) {
    const copyBtn = document.createElement('button');
    copyBtn.className = 'copy-btn';
    copyBtn.innerHTML = '<i class="fa-regular fa-copy"></i>';
    copyBtn.title = "Copy to clipboard";

    copyBtn.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(text);
            copyBtn.innerHTML = '<i class="fa-solid fa-check" style="color:var(--accent-color)"></i>';
            setTimeout(() => {
                copyBtn.innerHTML = '<i class="fa-regular fa-copy"></i>';
            }, 2000);
        } catch (err) {
            console.error('Failed to copy text: ', err);
        }
    });

    msgDiv.appendChild(copyBtn);
}

function showTypingIndicator() {
    const indicatorID = 'typing-' + Date.now();
    const msgDiv = document.createElement('div');
    msgDiv.className = 'message bot-msg typing-msg';
    msgDiv.id = indicatorID;

    msgDiv.innerHTML = `
        <div class="avatar"><i class="fa-solid fa-robot"></i></div>
        <div class="content typing-indicator">
            <div class="dot"></div>
            <div class="dot"></div>
            <div class="dot"></div>
        </div>
    `;
    elements.chatWindow.appendChild(msgDiv);
    scrollToBottom();
    return indicatorID;
}

function removeTypingIndicator(id) {
    const indicator = document.getElementById(id);
    if (indicator) {
        indicator.remove();
    }
}

async function typeWriterEffect(element, text) {
    element.innerHTML = '<span class="cursor"></span>';
    let i = 0;
    const speed = 15; // ms per char

    function type() {
        return new Promise((resolve) => {
            function step() {
                if (i < text.length) {
                    element.innerHTML = element.innerHTML.replace('<span class="cursor"></span>', '') + text.charAt(i) + '<span class="cursor"></span>';
                    i++;
                    scrollToBottom();
                    setTimeout(step, speed);
                } else {
                    element.innerHTML = text;
                    element.innerHTML = element.innerHTML.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
                    element.innerHTML = element.innerHTML.replace(/\*(.*?)\*/g, '<em>$1</em>');
                    element.innerHTML = element.innerHTML.replace(/\n/g, '<br>');
                    resolve();
                }
            }
            step();
        });
    }
    await type();
}

function scrollToBottom() {
    elements.chatWindow.scrollTop = elements.chatWindow.scrollHeight;
}

async function handleSend() {
    const text = elements.chatInput.value.trim();
    if (!text) return;

    // Clear input
    elements.chatInput.value = '';

    // Add user msg
    appendMessage('user', text);
    conversationHistory.push({ role: 'user', content: text });

    // Keep history sized
    if (conversationHistory.length > 20) {
        conversationHistory = conversationHistory.slice(-20);
    }

    const typingId = showTypingIndicator();
    setInputsDisabled(true);

    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                messages: conversationHistory,
                expert_type: currentExpert
            })
        });

        if (!response.ok) {
            const errData = await response.json().catch(() => ({}));
            throw new Error(errData.detail || `Server error: ${response.status}`);
        }

        const data = await response.json();
        removeTypingIndicator(typingId);

        await appendMessage('assistant', data.reply);
        conversationHistory.push({ role: 'assistant', content: data.reply });

    } catch (error) {
        removeTypingIndicator(typingId);
        console.error("API Error:", error);

        const msgDiv = document.createElement('div');
        msgDiv.className = 'message system-msg text-error';
        msgDiv.innerHTML = `
            <div class="avatar"><i class="fa-solid fa-triangle-exclamation" style="color: #ff4d4d;"></i></div>
            <div class="content" style="color: #ff4d4d; border-color: #ff4d4d; background: rgba(255, 77, 77, 0.1);">Error: ${error.message}</div>
        `;
        elements.chatWindow.appendChild(msgDiv);
        scrollToBottom();

        // remove last user message history if failed
        conversationHistory.pop();
    } finally {
        setInputsDisabled(false);
        elements.chatInput.focus();
    }
}

function setInputsDisabled(disabled) {
    elements.chatInput.disabled = disabled;
    elements.sendBtn.disabled = disabled;
    if (disabled) {
        elements.chatInput.style.opacity = '0.5';
        elements.sendBtn.style.opacity = '0.5';
    } else {
        elements.chatInput.style.opacity = '1';
        elements.sendBtn.style.opacity = '1';
    }
}

// Start app
init();