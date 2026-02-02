// Game state and messages
const gameFlow = [
    {
        message: "So I was thinking... 🤔",
        choices: [
            { text: "Listen Up →", next: 1 },
            { text: "Skip This Part →", next: 2 }
        ]
    },
    {
        message: "Valentine's Day is coming and I just realized I'm going to be free that day. Like, suspiciously free. 😅",
        choices: [
            { text: "Keep Going →", next: 2 },
            { text: "That's bold 😳", next: 2 }
        ]
    },
    {
        message: "And I was wondering... do you have any plans? Be honest. 👀",
        choices: [
            { text: "You're free too?", next: 3 },
            { text: "Maybe? 🤐", next: 4 }
        ]
    },
    {
        message: "Cool cool cool. So hypothetically... if you were free, would you want to spend Valentine's Day with me? (jk... unless? 👉👈)",
        choices: [
            { text: "Yes! Let's do it! ❤️", result: "yes" },
            { text: "Let me think about it...", result: "maybe" }
        ]
    },
    {
        message: "Fair enough! But just so you know... I'm definitely interested. 💕 So if you change your mind, I'll be waiting.",
        choices: [
            { text: "Got it 😊", result: "accepted" },
            { text: "Let me get back to you", result: "maybe" }
        ]
    }
];

let currentStep = 0;

function startAlgorithm() {
    switchScreen('introScreen', 'gameScreen');
    showStep(0);
}

function showStep(stepIndex) {
    currentStep = stepIndex;
    const step = gameFlow[stepIndex];
    const messageBox = document.getElementById('mainMessage');
    const buttonsContainer = document.getElementById('buttonsContainer');
    
    // Clear previous content
    buttonsContainer.innerHTML = '';
    
    // Animate message
    messageBox.textContent = '';
    typeWriterEffect(messageBox, step.message, 30);
    
    // Add buttons
    setTimeout(() => {
        step.choices.forEach((choice, index) => {
            const btn = document.createElement('button');
            btn.className = 'btn btn-choice';
            btn.textContent = choice.text;
            
            if (choice.result) {
                btn.onclick = () => showResult(choice.result);
            } else {
                btn.onclick = () => showStep(choice.next);
            }
            
            buttonsContainer.appendChild(btn);
            btn.style.animation = `slideIn ${0.3 + index * 0.1}s ease-out`;
        });
    }, step.message.length * 30);
}

function typeWriterEffect(element, text, speed) {
    let index = 0;
    const interval = setInterval(() => {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
        } else {
            clearInterval(interval);
        }
    }, speed);
}

function showResult(resultType) {
    let results = {
        yes: {
            title: "🎉 YES! 🎉",
            message: "I was really hoping you'd say that! This is the best Valentine's Day already. Let me know when and where, and I promise to make it worth your while. Can't wait to see you! 💕",
            emojis: ['💕', '✨', '🌹', '💕', '✨']
        },
        maybe: {
            title: "I'll Take It! 😊",
            message: "Okay, I appreciate the honesty. No pressure at all. But if you DO decide to keep Valentine's Day open, you know where to find me. Deal? 💚",
            emojis: ['💚', '😊', '🤞', '💚', '😊']
        },
        accepted: {
            title: "Thanks for Being Real 💙",
            message: "I'm glad we had this conversation. No pressure, no games. Just putting it out there that I'm into you and I'd love to spend time together. Whenever you're ready! 💙",
            emojis: ['💙', '😌', '🌟', '💙', '😌']
        }
    };
    
    const result = results[resultType];
    const titleEl = document.getElementById('resultTitle');
    const messageEl = document.getElementById('resultMessage');
    const emojisEl = document.getElementById('loveEmojis');
    
    titleEl.textContent = result.title;
    messageEl.textContent = result.message;
    emojisEl.innerHTML = result.emojis
        .map(emoji => `<span class="emoji">${emoji}</span>`)
        .join('');
    
    switchScreen('gameScreen', 'resultScreen');
}

function switchScreen(fromScreen, toScreen) {
    const from = document.getElementById(fromScreen);
    const to = document.getElementById(toScreen);
    
    from.classList.remove('active');
    setTimeout(() => {
        to.classList.add('active');
    }, 50);
}

function restart() {
    currentStep = 0;
    switchScreen('resultScreen', 'introScreen');
}

// Easter egg - swipe gesture support (for mobile)
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
}, false);

document.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, false);

function handleSwipe() {
    if (touchEndX < touchStartX - 50) {
        // Swiped left - move forward
        if (currentStep < gameFlow.length - 1) {
            showStep(currentStep + 1);
        }
    }
    if (touchEndX > touchStartX + 50) {
        // Swiped right - move back
        if (currentStep > 0) {
            showStep(currentStep - 1);
        }
    }
}
