# 🧠 AI Expert Hub

**AI Expert Hub** is a premium, enterprise-ready web application that provides users with instant access to 30 highly specialized Artificial Intelligence personas. Built with a focus on accuracy, domain strictness, and a stunning user experience, this platform is designed to be the ultimate interactive knowledge base.

## 🌟 The Vision

Instead of offering a single, generic chatbot that tries to know everything (and often hallucinates or gives vague answers), AI Expert Hub splits knowledge into **30 distinct, highly-focused domains**. Whether a user needs advice on buying a house, writing a Python script, or understanding consumer rights, there is a dedicated expert assigned to the task.

## 🚀 Key Features & Selling Points

### 1. 🛡️ Iron-Clad Domain Strictness (Jailbreak Protection)
This is the core value proposition of the app. Every single one of the 30 bots is programmed with strict "Negative Prompting" at the backend level. 
* If a user asks the **Medical Expert** about football scores, the bot will outright refuse and state it only handles medical queries.
* This prevents the AI from being "jailbroken", stops hallucinations, and ensures the application maintains a professional, trustworthy reputation.

### 2. 🎨 Premium App-Like UI/UX (Glassmorphism)
The frontend is designed to look like a high-end SaaS product:
* **Dynamic Theming**: Every one of the 30 experts has its own carefully selected CSS accent color and FontAwesome icon. The entire chat window organically shifts colors based on which expert you are talking to.
* **Responsive Grid Layout**: A flawless 5x3 scrolling grid ensures that all 30 cards are presented neatly on desktop, automatically stacking perfectly on mobile devices.
* **Haptic Feedback & Polish**: Features like smooth message bubble animations, "Copy to Clipboard" buttons, a "Clear Chat" feature, and subtle popup sound-effects make the application feel incredibly alive and responsive.

### 3. ⚡ Blazing Fast Architecture
* **Backend**: Powered by **FastAPI** (Python), ensuring asynchronous, lightning-fast request handling.
* **AI Engine**: Integrated with the **Groq API** running the LLaMA 3.1 model. Groq is known for its ultra-low latency, meaning the bots reply almost instantly, creating a fluid conversational experience.
* **Frontend**: Built using pure Vanilla HTML, CSS, and JavaScript. By avoiding heavy frontend frameworks, the app loads instantly and runs incredibly smooth on any device.

---

## 🤖 The 30 AI Experts Included:

1. **Medical** (Health, wellness, biology)
2. **Sports** (Stats, rules, history)
3. **Movie** (Cinema, actors, directors)
4. **IT Corporate** (Tech MNCs, salaries, culture)
5. **Government Jobs** (Sarkari Naukri, UPSC)
6. **Agriculture** (Farming, crops, pesticides)
7. **Temples & Heritage** (History, significance)
8. **Personal Finance** (Taxes, savings, markets)
9. **Travel & Tourism** (Itineraries, booking)
10. **Legal & Rights** (Basic law, consumer rights)
11. **Education & Career** (Degrees, planning)
12. **Culinary & Cooking** (Recipes, baking)
13. **Tech & Gadgets** (Consumer electronics, reviews)
14. **Fitness & Nutrition** (Workouts, diets)
15. **Automotive** (Cars, bikes, maintenance)
16. **History** (World events, ancient civilizations)
17. **Geography** (Maps, topography, capitals)
18. **Space & Astronomy** (Planets, astrophysics)
19. **Music & Audio** (Theory, instruments, bands)
20. **Art & Design** (History, sculpture, critique)
21. **Literature & Books** (Authors, poetry)
22. **Gaming & Esports** (Walkthroughs, culture)
23. **Pets & Animals** (Care, training, wildlife)
24. **Fashion & Style** (Trends, outfit planning)
25. **Real Estate** (Mortgages, housing markets)
26. **DIY & Home Repair** (Woodworking, plumbing)
27. **Philosophy** (Ethics, existentialism, logic)
28. **Linguistics** (Translation, grammar, etymology)
29. **Mental Health** (Mindfulness, stress, psychology)
30. **Startups** (Venture capital, scaling, pitching)

---

## 💻 Tech Stack
* **Python 3 / FastAPI** - Core backend routing and AI prompt structuring.
* **Uvicorn** - ASGI Web Server.
* **Groq SDK / API** - Ultra-fast LLM inference engine.
* **HTML5 / CSS3 / JavaScript** - Responsive, glassmorphic frontend UI.

## ▶️ Setup & Usage
1. Ensure you have your `GROQ_API_KEY` set in a `.env` file in the root directory.
2. Start the backend server: `python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000`
3. Visit `http://127.0.0.1:8000/app` in any modern web browser.
