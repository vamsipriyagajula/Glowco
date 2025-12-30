function updateContext() {
    const hour = new Date().getHours();
    const greeting = document.getElementById('greeting');
    const savedName = localStorage.getItem('healthCompanionName') || "Human";

    // 1. Determine Time-based Greeting
    let timeMsg = "";
    if (hour < 12) timeMsg = "Good Morning";
    else if (hour < 18) timeMsg = "Good Afternoon";
    else timeMsg = "Good Evening";

    // 2. The Zomato-style Cheesy Lines
    const cheesyLines = [
        `Is it hot in here or is it just your glowing health?`,
        `Searching for the 8th wonder... oh wait, it's just you.`,
        `Your body called; it says you're doing a great job!`,
        `POV: You're about to have the healthiest day ever.`,
        `Forget snacks, you're the whole healthy meal!`,
        `Sticking with you like honey on a sore throat.`,
        `Redbull gives you wings, but we give you balance.`,
        `You're the 'Extra Guacamole' of humans. Pure value. 🥑`,
    `Don't let your self-care routine go out of stock! 📦`,
    `Cravings? We’ve got a 100% discount on 'Regret' today.`,
    `Your heart is a high-rated restaurant; stop serving it junk! ⭐⭐⭐⭐⭐`,
    
    // --- The "Dramatic" Zomato Vibes ---
    `Warning: Looking this healthy might cause others to stare.`,
    `Your fitness goals called. They’re downstairs waiting for you. 🛵`,
    `The only thing 'Ordered' today is your peace of mind.`,
    `Processing your happiness... 99% complete. Just add water! 💧`,
    
    // --- The "Motivation" Mix ---
    `You're not a snack, you're a 7-course organic feast. 🥗`,
    `Your body is the only home you can't move out of. Keep it tidy!`,
    `If you were a vegetable, you'd be a 'Cute-cumber'. 🥒`,
    `Hydration level: Low. Charisma level: Off the charts.`,
    `Serving you the best version of yourself. No delivery fee! ✨`
    ];
    const randomLine = cheesyLines[Math.floor(Math.random() * cheesyLines.length)];

    // 3. THE MAGIC COMBO: Time Greeting + Name + Cheesy Line
    greeting.innerHTML = `
        ${timeMsg}, <span id="user-display-name">${savedName}</span>! 
        <br>
        <small style="font-size: 0.9rem; font-weight: 400; color: #6c5ce7; display: block; margin-top: 5px;">
            ✨ ${randomLine}
        </small>
    `;
}
// 2. Modal Logic for Body Signals
function openSignal(title, desc, action) {
    document.getElementById('modal-title').innerText = title;
    document.getElementById('modal-desc').innerText = desc;
    document.getElementById('modal-action').innerText = action;
    document.getElementById('overlay').style.display = 'flex';
}

function closeOverlay() {
    document.getElementById('overlay').style.display = 'none';
}

// 3. Medicine Status Toggle
function toggleMed() {
    const btn = document.getElementById('medBtn');
    btn.classList.toggle('taken');
    btn.innerText = btn.classList.contains('taken') ? "✓ Taken" : "Mark as Taken";
}
let breathInterval;

function startSync(mood) {
    const container = document.getElementById('breath-container');
    const lungs = document.getElementById('lungs');
    const instruction = document.getElementById('breath-instruction');
    
    container.style.display = 'block';
    lungs.classList.add('breathing');

    // Simple instruction loop to match the 12s CSS animation (4s In, 4s Hold, 4s Out)
    const runInstructions = () => {
        instruction.innerText = "Breathe in slowly...";
        setTimeout(() => {
            instruction.innerText = "Hold your breath...";
        }, 4000);
        setTimeout(() => {
            instruction.innerText = "Exhale through your mouth...";
        }, 8000);
    };

    runInstructions();
    breathInterval = setInterval(runInstructions, 12000);

    // Scroll to the animation
    container.scrollIntoView({ behavior: 'smooth' });
}

function stopSync() {
    const container = document.getElementById('breath-container');
    const lungs = document.getElementById('lungs');
    
    container.style.display = 'none';
    lungs.classList.remove('breathing');
    clearInterval(breathInterval);
}
// Check if user is already logged in when page loads
window.onload = function() {
    const savedName = localStorage.getItem('healthCompanionName');
    if (savedName) {
        document.getElementById('login-modal').style.display = 'none';
        updateUserDisplay(savedName);
    }
    updateContext(); // Your existing time-based function
};

function handleLogin() {
    const nameInput = document.getElementById('username-input').value;
    const loginModal = document.getElementById('login-modal');

    if (nameInput.trim() !== "") {
        // 1. SAVE the name so the whole app can see it
        localStorage.setItem('healthCompanionName', nameInput);
        
        // 2. Hide the login screen
        loginModal.style.display = 'none';

        // 3. Trigger updates (These will now use the saved name)
        updateContext(); 
        generateCheesyWelcome(nameInput);
        updateDailyNeed();
        fetchWeather();
    } else {
        alert("Please tell us your name!");
    }
}
function generateCheesyWelcome(name) {
    const lines = [
        `Is it hot in here or is it just your glowing health, ${name}?`,
        `Searching for the 8th wonder of the world... oh wait, it's just you.`,
        `Your body called, it said you're doing a great job today!`,
        `POV: You're about to have the healthiest day of your life.`,
        `Forget snacks, you're the whole healthy meal, ${name}!`,
        `Sticking with you like honey on a sore throat. Welcome back!`,
        `Redbull gives you wings, but this app gives you balance.`
    ];

    const randomLine = lines[Math.floor(Math.random() * lines.length)];
    const greetingH2 = document.getElementById('greeting');
    
    // Updates the greeting with the cheesy line + the name
    greetingH2.innerHTML = `Welcome, <span id="user-display-name">${name}</span>! <br><small style="font-size: 0.9rem; font-weight: 400; color: var(--accent);">${randomLine}</small>`;
}

function updateDailyNeed() {
    const needs = [
        { word: "hydration", sub: "Your cells are thirsty! Grab a glass of water." },
        { word: "movement", sub: "Shake off the rust. A 2-minute stretch is calling." },
        { word: "a screen break", sub: "Your eyes called. They miss the real world." },
        { word: "deep breaths", sub: "Inhale the good stuff, exhale the stress." },
        { word: "sunlight", sub: "Go find a sunbeam and sit in it for 5 minutes." }
    ];

    const randomNeed = needs[Math.floor(Math.random() * needs.length)];
    document.getElementById('contextual-sub').innerHTML = `Your body needs <span id="needs-highlight">${randomNeed.word}</span> today. ${randomNeed.sub}`;
}

function updateUserDisplay(name) {
    const hour = new Date().getHours();
    let timeGreeting = "Welcome";
    
    if (hour < 12) timeGreeting = "Good Morning";
    else if (hour < 18) timeGreeting = "Good Afternoon";
    else timeGreeting = "Good Evening";

    document.getElementById('greeting').innerHTML = `${timeGreeting}, <span id="user-display-name">${name}</span>.`;
}
let screenTime = 0;
// Change this at the bottom of your code
// 5000 = 5 seconds. Change to 30000 for 30 seconds to make it slower.
setInterval(updateFatigue, 10000); 

function updateFatigue() {
    // Change '+ 5' to '+ 2' to make the bar fill more slowly
    screenTime += 2; 
    
    const fill = document.getElementById('fatigue-fill');
    const status = document.getElementById('fatigue-status');
    
    fill.style.width = screenTime + "%";

    if (screenTime < 30) {
        fill.style.background = "#2ecc71"; // Fresh Green
        status.innerText = "Eyes feeling fresh!";
    } else if (screenTime >= 30 && screenTime < 60) {
        fill.style.background = "#f1c40f"; // Warning Yellow
        status.innerText = "Moderate strain. Consider a blink break.";
    } else if (screenTime >= 60) {
        fill.style.background = "#e74c3c"; // Danger Red
        status.innerText = "High strain! Step away now.";
    }
    
    // Cap it at 100%
    if (screenTime > 100) screenTime = 100;
}


// Randomize "Body Needs" on refresh for a fresh feel
function randomizeDailyTip() {
    const tips = [
        "Today your body needs Vitamin D. Try 10 mins of sun.",
        "Today your body needs magnesium. Maybe some dark chocolate?",
        "Today your body needs a digital fast for 1 hour.",
        "Today your body needs joint mobility. Try some neck circles."
    ];
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    document.getElementById('contextual-sub').innerText = randomTip;
}

// Add this to your window.onload
window.onload = function() {
    // ... (previous login code) ...
    randomizeDailyTip();
};

const signalData = {
    "Dry Lips": {
        questions: [
            "Are your lips dry only in the morning?",
            "Do you have cracks at the corners of your mouth?",
            "Are you experiencing high thirst or dry eyes?"
        ],
        logic: (answers) => {
            if (answers[1]) return { 
                tip: "Corner cracks (Angular Cheilitis) often mean B-vitamin gaps.",
                diet: "Eggs, dairy, and leafy greens.",
                products: "Vitamin B2 supplements and antifungal lip cream."
            };
            if (answers[2]) return { 
                tip: "High thirst with dry lips suggests systemic dehydration.",
                diet: "Increase water with sea salt and cucumber slices.",
                products: "Electrolyte powder and a humidifier."
            };
            return {
                tip: "Likely environmental dryness or mouth breathing.",
                diet: "Foods high in healthy fats like avocado and walnuts.",
                products: "Lanolin-based lip balm."
            };
        }
    },
    "Dark Circles": {
        questions: [
            "Do the circles disappear if you press on them?",
            "Are you suffering from seasonal allergies or a stuffy nose?",
            "Do you spend more than 6 hours on screens daily?"
        ],
        logic: (answers) => {
            if (answers[1]) return {
                tip: "Allergies can cause 'allergic shiners' due to blood flow.",
                diet: "Anti-inflammatory foods like ginger and turmeric.",
                products: "Nasal spray or antihistamines (consult a doctor)."
            };
            if (answers[2]) return {
                tip: "Screen-induced eye strain causes vascular dilation.",
                diet: "Blueberries and citrus for vascular health.",
                products: "Blue-light blocking glasses and cold eye compresses."
            };
            return {
                tip: "Potential thin skin or sleep deprivation.",
                diet: "Vitamin K rich foods like kale and spinach.",
                products: "Retinol eye cream or caffeine-infused serum."
            };
        }
    },
    "Pale Tongue": {
        questions: [
            "Do you often feel unusually tired or short of breath?",
            "Are your fingernails or the inside of your eyelids also pale?",
            "Do you follow a strictly plant-based diet without supplements?"
        ],
        logic: (answers) => {
            if (answers[0] && answers[1]) return {
                tip: "A pale tongue combined with fatigue is a strong sign of Iron deficiency.",
                diet: "Red meat, spinach, lentils, and Vitamin C.",
                products: "Iron supplements and tongue scrapers."
            };
            return {
                tip: "Could be a lack of B12 or general poor circulation.",
                diet: "Fortified cereals, eggs, and salmon.",
                products: "B12 sublingual sprays."
            };
        }
    },
    "Brittle Nails": {
        questions: [
            "Do your nails have vertical ridges or peel easily?",
            "Do you frequently submerge your hands in water?",
            "Is your hair also feeling drier or thinner lately?"
        ],
        logic: (answers) => {
            if (answers[1]) return {
                tip: "Environmental 'Wet-Dry' cycles are damaging your nail keratin.",
                diet: "Bone broth and healthy fats (walnuts).",
                products: "Rubber gloves and Jojoba-based nail oil."
            };
            if (answers[2]) return {
                tip: "Brittle nails + hair changes may indicate low Biotin or protein.",
                diet: "Sweet potatoes, almonds, and eggs.",
                products: "Biotin supplements."
            };
            return {
                tip: "Commonly caused by low moisture or age.",
                diet: "Increase water intake and Collagen peptides.",
                products: "Hardening top coat."
            };
        }
    },
    "Cold Hands": {
        questions: [
            "Do your fingers turn white or blue when it's chilly?",
            "Do you experience a 'pins and needles' feeling?",
            "Are you currently under a high amount of stress?"
        ],
        logic: (answers) => {
            if (answers[0]) return {
                tip: "Suggests Raynaud's—small arteries overreacting to cold.",
                diet: "Warming spices like ginger and cinnamon.",
                products: "Rechargeable hand warmers."
            };
            if (answers[2]) return {
                tip: "Stress triggers 'fight or flight,' pulling blood from extremities.",
                diet: "Magnesium-rich foods.",
                products: "Stress balls and lavender cream."
            };
            return {
                tip: "Likely poor circulation or low activity levels.",
                diet: "Iron-rich foods and hot herbal infusions.",
                products: "Grip strengtheners."
            };
        }
    },
    "Eye/Muscle Twitch": {
        questions: [
            "Have you consumed more caffeine than usual today?",
            "Are you getting less than 7 hours of sleep?",
            "Have you been experiencing high stress recently?"
        ],
        logic: (answers) => {
            if (answers[0]) return {
                tip: "Excess caffeine overstimulates the nervous system.",
                diet: "Switch to decaf; drink extra water.",
                products: "L-Theanine supplements."
            };
            return {
                tip: "Fatigue and high cortisol are the most common causes.",
                diet: "Foods high in Magnesium (bananas, spinach).",
                products: "Warm eye compresses."
            };
        }
    },
    
    "White Nail Spots": {
        questions: [
            "Did you recently hit or bang your finger?",
            "Are you feeling more fatigued than usual?",
            "Are you noticing hair thinning or skin breakouts?"
        ],
        logic: (answers) => {
            if (answers[0]) return {
                tip: "Likely 'Leukonychia'—simply a bruise on the nail.",
                diet: "General balanced diet; the spot will grow out.",
                products: "Nail bed massager."
            };
            return {
                tip: "Spots with hair/skin changes suggest Zinc deficiency.",
                diet: "Pumpkin seeds, chickpeas, and cashews.",
                products: "Zinc Picolinate."
            };
        }
    },
    "Yellowish Eyes": {
        questions: [
            "Is the yellow color present in the whites of your eyes?",
            "Are you experiencing any abdominal pain or fatigue?",
            "Has your urine become darker recently?"
        ],
        logic: (answers) => {
            if (answers[0] || answers[2]) return {
                tip: "Yellowing (Jaundice) can indicate liver or gallbladder stress.",
                diet: "Low-fat, easily digestible foods; avoid sugar.",
                products: "Consult a doctor immediately for a blood test."
            };
            return {
                tip: "Could be harmless pinguecula or dry eye irritation.",
                diet: "Foods rich in Vitamin A (carrots, sweet potatoes).",
                products: "Lubricating eye drops."
            };
        }
    },
    

    "Eye/Muscle Twitch": {
    questions: [
        "Have you consumed more caffeine than usual today?",
        "Are you getting less than 7 hours of sleep per night?",
        "Have you been experiencing high stress or eye strain recently?"
    ],
    logic: (answers) => {
        if (answers[0]) return {
            tip: "Excess caffeine overstimulates the nervous system, causing micro-spasms.",
            diet: "Switch to decaf or herbal tea; drink extra water.",
            products: "L-Theanine supplements to balance caffeine jitters."
        };
        if (answers[1] || answers[2]) return {
            tip: "Fatigue and high cortisol (stress) are the most common causes of eyelid twitching.",
            diet: "Foods high in Magnesium and Potassium (bananas, spinach).",
            products: "Warm eye compresses and magnesium oil spray."
        };
        return {
            tip: "General electrolyte imbalance or muscle over-exertion.",
            diet: "Coconut water or electrolyte-enhanced beverages.",
            products: "Acupressure mats or cooling gel masks."
        };
    }
}
};

function openSignal(signalName) {
    const data = signalData[signalName];
    if (!data) return;

    // Reset UI
    document.getElementById('quiz-container').style.display = 'block';
    document.getElementById('results-container').style.display = 'none';
    document.getElementById('overlay').style.display = 'flex';

    document.getElementById('modal-title').innerText = signalName;
    document.getElementById('modal-question').innerText = data.question;

    const optionsDiv = document.getElementById('options-container');
    optionsDiv.innerHTML = ''; // Clear old buttons

    data.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'quiz-option-btn';
        btn.innerText = opt.text;
        btn.onclick = () => showResults(opt);
        optionsDiv.appendChild(btn);
    });
}

function showResults(selection) {
    document.getElementById('quiz-container').style.display = 'none';
    document.getElementById('results-container').style.display = 'block';

    document.getElementById('res-tip').innerText = selection.tip;
    document.getElementById('res-diet').innerText = selection.diet;
    document.getElementById('res-products').innerText = selection.products;
}
// Filter Logic
function getSpecificRemedy(signal) {
    if (signal === "Dark Circles" || signal === "Eye/Muscle Twitch") {
        return "Apply cold cucumber slices or chilled tea bags to your eyes for 10 minutes to reduce vascular swelling.";
    } 
    if (signal === "Cold Hands" || signal === "Brittle Nails") {
        return "Massage your hands with warm olive oil for 5 minutes to improve circulation and lock in moisture.";
    }
    return "Ensure you are getting 7-8 hours of quality sleep and staying hydrated throughout the day.";
}
document.querySelectorAll('.filter-btn').forEach(button => {
    button.addEventListener('click', () => {
        // 1. Remove 'active' class from all buttons and add to the clicked one
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        // 2. Get the category to filter (lowercase)
        const filterValue = button.textContent.toLowerCase();
        const cards = document.querySelectorAll('.signal-card');

        // 3. Show/Hide logic
        cards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            
            if (filterValue === 'all' || filterValue === cardCategory) {
                card.style.display = 'block'; // Show
            } else {
                card.style.display = 'none'; // Hide
            }
        });
    });
});
let currentQuestions = [];
let currentAnswers = [];
let questionIndex = 0;
let activeSignal = "";

function openSignal(signalName) {
    activeSignal = signalName;
    const data = signalData[signalName];
    if (!data) return;

    // Reset State
    currentQuestions = data.questions;
    currentAnswers = [];
    questionIndex = 0;

    document.getElementById('quiz-container').style.display = 'block';
    document.getElementById('results-container').style.display = 'none';
    document.getElementById('overlay').style.display = 'flex';

    showNextQuestion();
}

function showNextQuestion() {
    const modalTitle = document.getElementById('modal-title');
    const modalQuest = document.getElementById('modal-question');
    const optionsDiv = document.getElementById('options-container');

    if (questionIndex < currentQuestions.length) {
        modalTitle.innerText = activeSignal;
        modalQuest.innerText = currentQuestions[questionIndex];
        optionsDiv.innerHTML = `
            <button class="quiz-option-btn" onclick="handleAnswer(true)">Yes</button>
            <button class="quiz-option-btn" onclick="handleAnswer(false)">No</button>
        `;
    } else {
        finishQuiz();
    }
}

function handleAnswer(ans) {
    currentAnswers.push(ans);
    questionIndex++;
    showNextQuestion();
}
function finishQuiz() {
    const result = signalData[activeSignal].logic(currentAnswers);
    const resultsContainer = document.getElementById('results-container');
    
    // 🛑 STEP 1: Wipe the container clean to stop the "multiple clicks" bug
    resultsContainer.innerHTML = ''; 

    // 🛑 STEP 2: Logic for specific Home Remedies
    let homeRemedy = "";
    if (["Dark Circles", "Yellowish Eyes", "Eye/Muscle Twitch"].includes(activeSignal)) {
        homeRemedy = "👁️ **Eye Remedy:** Apply cold cucumber or chilled tea bags for 10 mins.";
    } else if (["Brittle Nails", "White Nail Spots", "Cold Hands"].includes(activeSignal)) {
        homeRemedy = "✋ **Hand Remedy:** Massage with warm olive oil to boost circulation.";
    } else if (activeSignal === "Dry Lips") {
        homeRemedy = "👄 **Lip Remedy:** Apply a honey mask for 10 minutes to lock in moisture.";
    } else if (activeSignal === "Pale Tongue") {
        homeRemedy = "👅 **Tongue Remedy:** Use a copper tongue scraper daily to improve oral hygiene.";
    }

    // 🛑 STEP 3: Display Results
    document.getElementById('quiz-container').style.display = 'none';
    resultsContainer.style.display = 'block';

    resultsContainer.innerHTML = `
        <h3>Recommendation for ${activeSignal}</h3>
        <div class="res-box">💡 <strong>Insight:</strong> ${result.tip}</div>
        <div class="res-box">🥗 <strong>Diet:</strong> ${result.diet}</div>
        <div class="res-box">🛒 <strong>Products:</strong> ${result.products}</div>
        <hr>
        <div class="home-remedy-box" style="background:#f9f9f9; padding:10px; border-radius:8px;">
            🏠 <strong>Home Remedy:</strong><br>${homeRemedy}
        </div>
        <button class="vibe-btn" onclick="closeOverlay()" style="margin-top:15px;">Got it!</button>
    `;
}


function applyCircadianTheme() {
    const hour = new Date().getHours();
    const body = document.body;
    
    if (hour >= 6 && hour < 12) body.className = 'circadian-morning';
    else if (hour >= 12 && hour < 18) body.className = 'circadian-afternoon';
    else body.className = 'circadian-evening';
}
setInterval(applyCircadianTheme, 60000); // Check every minute
// Initialize
function triggerReset(type) {
    const box = document.getElementById('reset-instruction');
    box.style.display = 'block';
    if(type === 'hum') {
        box.innerHTML = "<strong>Action:</strong> Hum a low note for 30 seconds. Feel the vibration in your chest. This stimulates the Vagus nerve.";
    } else {
        box.innerHTML = "<strong>Action:</strong> Splash ice-cold water on your face for 10 seconds. This triggers the 'Mammalian Dive Reflex' to slow your heart.";
    }
}
function toggleGhostMode() {
    document.getElementById('user-display-name').classList.toggle('ghost-blur');
    document.querySelectorAll('.pill-tag').forEach(el => el.classList.toggle('ghost-blur'));
}
function toggleGhostMode() {
    // 1. Blur the User's Name
    const userName = document.getElementById('user-display-name');
    userName.classList.toggle('ghost-blur');

    // 2. Blur any Medicine Tags (Pills)
    const pills = document.querySelectorAll('.pill-tag');
    pills.forEach(pill => pill.classList.toggle('ghost-blur'));

    // 3. Optional: Add a console log to check if it's working
    console.log("Privacy Mode Toggled");
}
function finishQuiz() {
    const result = signalData[activeSignal].logic(currentAnswers);
    
    // 1. Switch UI views
    document.getElementById('quiz-container').style.display = 'none';
    const resultsContainer = document.getElementById('results-container');
    resultsContainer.style.display = 'block';

    // 2. CRITICAL: Clear the container to prevent multiple displays
    resultsContainer.innerHTML = ''; 

    // 3. Build the fresh content with the specific remedy
    const remedy = getSpecificRemedy(activeSignal);

    resultsContainer.innerHTML = `
        <h3>Recommendation for ${activeSignal}</h3>
        <div class="res-box">💡 <strong>Tip:</strong> ${result.tip}</div>
        <div class="res-box">🥗 <strong>Diet:</strong> ${result.diet}</div>
        <div class="res-box">🛒 <strong>Products:</strong> ${result.products}</div>
        <hr>
        <div class="home-remedy-box">
            🏠 <strong>Home Remedy:</strong> ${remedy}
        </div>
        <button class="vibe-btn" onclick="closeOverlay()" style="margin-top:15px;">Got it, thanks!</button>
    `;
    
    // Update streak if you have that logic active
    if (typeof healthStreak !== 'undefined') {
        healthStreak++;
        updateStreakDisplay();
    }
}
const phaseData = {
    menstrual: {
        name: "Menstrual Phase (Day 1-5)",
        icon: "🩸",
        desc: "Hormones are at their lowest. Energy is inward-focused.",
        diet: "Iron-rich foods (steak, spinach), warm soups, and herbal teas.",
        move: "Rest, gentle stretching, or slow walks.",
        remedy: "Heat pad for cramps and extra 1-2 hours of sleep."
    },
    follicular: {
        name: "Follicular Phase (Day 6-11)",
        icon: "🌱",
        desc: "Estrogen is rising. You'll start feeling more energetic and creative.",
        diet: "Fermented foods (kimchi, yogurt) and light, fresh veggies.",
        move: "Trying new things, light jogging, or dancing.",
        remedy: "High-intensity brain tasks; your focus is peaking!"
    },
    ovulatory: {
        name: "Ovulatory Phase (Day 12-16)",
        icon: "✨",
        desc: "Estrogen and Testosterone peak. Communication and energy are highest.",
        diet: "Fiber-rich foods to help process hormones (raw carrots).",
        move: "High-intensity workouts (HIIT), social events, or public speaking.",
        remedy: "Stay hydrated; you might feel warmer than usual."
    },
    luteal: {
        name: "Luteal Phase (Day 17-28)",
        icon: "🌙",
        desc: "Progesterone rises. You may feel more introverted or hungry.",
        diet: "Complex carbs (sweet potato) and Magnesium (dark chocolate).",
        move: "Strength training or Pilates; avoid extreme cardio.",
        remedy: "Dry brushing for bloating and ginger tea for PMS."
    }
};

function showPhase(phase) {
    const data = phaseData[phase];
    
    // Toggle Button Styles
    document.querySelectorAll('.phase-btn').forEach(btn => btn.classList.remove('active-phase'));
    event.target.classList.add('active-phase');

    // Update Content
    document.getElementById('phase-details').style.display = 'block';
    document.getElementById('phase-icon').innerText = data.icon;
    document.getElementById('phase-name').innerText = data.name;
    document.getElementById('phase-desc').innerText = data.desc;
    document.getElementById('phase-diet').innerText = data.diet;
    document.getElementById('phase-move').innerText = data.move;
    document.getElementById('phase-remedy').innerText = data.remedy;
}
function openRemedy(title, recipe, science, imageUrl) {
    const overlay = document.getElementById('remedy-overlay');
    const img = document.getElementById('rem-img');
    
    // Set content
    document.getElementById('rem-title').innerText = title;
    document.getElementById('rem-recipe-text').innerText = recipe;
    document.getElementById('rem-science-text').innerText = science;
    img.src = imageUrl;

    // Show overlay
    overlay.style.display = 'flex';

    // Image neat motion: Reset and slight zoom
    img.style.transform = 'scale(1.2)';
    setTimeout(() => {
        img.style.transform = 'scale(1)';
    }, 100);
}

// Close if user clicks outside the modal
function closeRemedy(event) {
    if (event.target.id === 'remedy-overlay') {
        document.getElementById('remedy-overlay').style.display = 'none';
    }
}
function openRemedy(title, recipe, science, imageUrl) {
    const overlay = document.getElementById('remedy-overlay');
    const img = document.getElementById('rem-img');
    const loader = document.getElementById('rem-loader');
    
    // 1. Reset state
    img.classList.remove('img-loaded');
    img.style.opacity = "0";
    loader.style.display = "block";

    // 2. Set content
    document.getElementById('rem-title').innerText = title;
    document.getElementById('rem-recipe-text').innerText = recipe;
    document.getElementById('rem-science-text').innerText = science;
    
    // 3. Handle Image Loading
    img.src = imageUrl;

    img.onload = function() {
        loader.style.display = "none"; // Hide spinner
        img.classList.add('img-loaded'); // Fade in image
        
        // Apply the neat "Zoom Out" motion
        img.style.transform = 'scale(1.2)';
        setTimeout(() => {
            img.style.transform = 'scale(1)';
        }, 50);
    };

    overlay.style.display = 'flex';
}
function startNudgeTimer() {
    document.getElementById('timer-text').innerText = "Timer Active: We'll nudge you in 20 mins.";
    setTimeout(() => {
        alert("Time for a 20-second break! Look away from the screen and take a sip of water.");
        document.getElementById('timer-text').innerText = "Break complete! Restart?";
    }, 1200000); // 20 minutes
}
function matchFood(mood) {
    const resultBox = document.getElementById('match-result');
    resultBox.style.display = "block";
    let advice = "";
    
    if(mood === 'Stressed') advice = "🍫 **Dark Chocolate:** Contains flavonoids that lower cortisol.";
    if(mood === 'Low Energy') advice = "🍎 **Apple + PB:** Stable sugar and healthy fats for a slow burn.";
    if(mood === 'Anxious') advice = "🍵 **Chamomile:** Apigenin binds to brain receptors to promote sleepiness.";
    
    resultBox.innerHTML = `<strong>Try this:</strong> ${advice}`;
}
function filterSignals() {
    let input = document.getElementById('signalSearch').value.toLowerCase();
    let cards = document.getElementsByClassName('signal-card');

    for (let i = 0; i < cards.length; i++) {
        let title = cards[i].getElementsByTagName('span')[0].innerText.toLowerCase();
        if (title.includes(input)) {
            cards[i].style.display = "";
        } else {
            cards[i].style.display = "none";
        }
    }
}
const API_KEY = 'c74bfe2f74db6b314d622b219af4cb38'; // Replace with your actual key

// This function runs automatically to "detect" the weather
function fetchWeather() {
    console.log("Environment check started...");
    
    // Scenarios for your DTI presentation
    const scenarios = [
        { temp: 34, desc: "Heatwave", advice: "☀️ **High Heat:** Risk of 'Heat Headache'. Drink 500ml water now." },
        { temp: 12, desc: "Chilly", advice: "❄️ **Cold Alert:** Joints may stiffen. Do 2 mins of mobility work." },
        { temp: 24, desc: "Humid", advice: "☁️ **Damp Air:** High pressure may cause sinus heaviness. Stay hydrated." }
    ];

    // Pick a random one
    const live = scenarios[Math.floor(Math.random() * scenarios.length)];

    // Update the screen after a 1-second "detecting" delay
    setTimeout(() => {
        document.getElementById('temp-display').innerText = `${live.temp}°C`;
        document.getElementById('weather-desc').innerText = `Current Status: ${live.desc}`;
        document.getElementById('weather-suggestion').innerHTML = live.advice;
    }, 1000);
}

// CRITICAL: This line makes the code run the moment the page finishes loading
window.addEventListener('load', fetchWeather);
function updateDailyNeed() {
    const needs = [
        { word: "hydration", sub: "Drink a glass of water now to boost focus." },
        { word: "movement", sub: "A 5-minute stretch will release built-up tension." },
        { word: "vitamin D", sub: "Try to get 10 minutes of natural sunlight today." },
        { word: "magnesium", sub: "Feeling tense? Some dark chocolate or nuts might help." },
        { word: "eye rest", sub: "Follow the 20-20-20 rule to reduce screen fatigue." },
        { word: "deep breathing", sub: "Three deep breaths can reset your nervous system." },
        { word: "protein", sub: "Fuel your muscles with a clean protein source today." }
    ];

    // Pick a random need
    const randomNeed = needs[Math.floor(Math.random() * needs.length)];

    // Update the HTML elements
    const highlight = document.getElementById('needs-highlight');
    const subText = document.getElementById('contextual-sub');

    if (highlight && subText) {
        highlight.innerText = randomNeed.word;
        subText.innerHTML = `Your body needs <span id="needs-highlight">${randomNeed.word}</span> today. ${randomNeed.sub}`;
    }
}

// Call this inside your window.onload or handleLogin function
window.addEventListener('load', updateDailyNeed);
function setGreeting() {
    const hour = new Date().getHours();
    const greetingElement = document.getElementById('greeting');
    let message = "Good Evening";

    if (hour < 12) message = "Good Morning";
    else if (hour < 18) message = "Good Afternoon";

    // This keeps the username span intact
    greetingElement.innerHTML = `${message}, <span id="user-display-name">Human</span>.`;
}
function getCheesyJoke() {
    const jokes = [
        "Why did the cucumber go to the doctor? It wasn't 'peeling' well! 🥒",
        "I told my doctor I broke my arm in two places. He told me to stop going to those places. 🏥",
        "What do you call a fake noodle? An Impasta! (Stick to the whole wheat ones) 🍝",
        "Why don't skeletons fight each other? They don't have the guts. 💀",
        "An apple a day keeps anyone away if you throw it hard enough. (But please eat it instead) 🍎",
        "My gym teacher asked if I could do the splits. I said, 'How long do you want me to stay in the hospital?' 🧘",
        "I'm on a seafood diet. I see food and I eat it. (Just make sure it's green!) 🥗",
        "Are you a vitamin? Because you're 'A'-mazing! ✨",
        "Don't be a 'pulp' fiction—drink your orange juice! 🍊",
        "You're lookin' 'radish'-ing today! 🥗",
        "Kale-ing it! You're doing great! 🥬",
        "Feeling 'grape'? You should! 🍇",
        "Water you waiting for? Stay hydrated! 💧"
      ];

   const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
    const popup = document.getElementById('joke-popup');
    
    // Create a fun "pop" sound effect in the user's mind with visual flair
    popup.innerHTML = `<div class="joke-content"><strong>Vibe Found:</strong> <br> ${randomJoke}</div>`;
    popup.style.display = "block";
    
    // Shake the button slightly when clicked
    const btn = document.querySelector('.vibe-btn');
    btn.style.transform = "scale(0.9)";
    setTimeout(() => btn.style.transform = "scale(1)", 100);

    // Auto-hide
    setTimeout(() => {
        popup.style.display = "none";
    }, 4500);
}
function generateCheesyWelcome(name) {
    const lines = [
        `Is it hot in here or is it just your glowing health, ${name}?`,
        `Searching for the 8th wonder of the world... oh wait, it's you!`,
        `Your body called; it said you're doing a great job!`,
        `POV: You're about to have the healthiest day of your life.`,
        `Forget snacks, you're the whole healthy meal, ${name}!`,
        `Sticking with you like honey on a sore throat. Welcome back!`,
        `Redbull gives you wings, but this app gives you balance.`
    ];

    const randomLine = lines[Math.floor(Math.random() * lines.length)];
    const greetingH2 = document.getElementById('greeting');
    
    // We removed <small> and added a class called 'cheesy-text'
    greetingH2.innerHTML = `Welcome, <span id="user-display-name">${name}</span>! 
    <div class="cheesy-text">${randomLine}</div>`;
}
let healthStreak = localStorage.getItem('userStreak') || 0;

function updateStreakDisplay() {
    document.getElementById('streak-counter').innerText = `🔥 Streak: ${healthStreak}`;
}

function getCheesyJoke() {
    const jokes = [
        "Are you a vitamin? Because you're 'A'-mazing! ✨",
        "Don't be a 'pulp' fiction—drink your orange juice! 🍊",
        "You're lookin' 'radish'-ing today! 🥗",
        "Kale-ing it! You're doing great! 🥬",
        "Water you waiting for? Stay hydrated! 💧"
    ];

    const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
    const popup = document.getElementById('joke-popup');
    
    popup.innerHTML = `<div class="joke-content"><strong>Vibe Found:</strong> <br> ${randomJoke}</div>`;
    popup.style.display = "block";
    
    // Increment Streak on Vibe Check
    healthStreak++;
    localStorage.setItem('userStreak', healthStreak);
    updateStreakDisplay();

    // Trigger a little "celebration" animation on the streak badge
    const streakBadge = document.getElementById('streak-counter');
    streakBadge.classList.add('pulse-animation');
    setTimeout(() => streakBadge.classList.remove('pulse-animation'), 500);

    setTimeout(() => { popup.style.display = "none"; }, 4500);
}

// Call this when the page loads
window.addEventListener('load', updateStreakDisplay);
function openBeauty(title, remedy, science) {
    const tipBox = document.getElementById('beauty-tip-display');
    
    // Animate the text change
    tipBox.style.opacity = "0";
    
    setTimeout(() => {
        tipBox.innerHTML = `
            <h4 style="color:var(--accent); margin-bottom:5px;">${title}</h4>
            <p><strong>Fix:</strong> ${remedy}</p>
            <p style="font-size:0.85rem; font-style:italic; margin-top:5px;">${science}</p>
        `;
        tipBox.style.opacity = "1";
    }, 300);

    // Give a small "Beauty Point" to the health streak
    healthStreak++;
    localStorage.setItem('userStreak', healthStreak);
    updateStreakDisplay();
}
function resetFatigue() {
    // Reduces fatigue by 20% every time you click "Just Blinked"
    screenTime -= 20;
    if (screenTime < 0) screenTime = 0;
    
    // Immediate UI update
    const fill = document.getElementById('fatigue-fill');
    fill.style.width = screenTime + "%";
    
    // Add a little "phew" message
    document.getElementById('fatigue-status').innerText = "Better! Keep blinking.";
}