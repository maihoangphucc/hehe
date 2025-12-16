let userName = '';
let currentStep = 1;
const totalSteps = 4;

// Tạo sao
for (let i = 0; i < 100; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.animationDelay = Math.random() * 3 + 's';
    document.body.appendChild(star);
}

// Tạo ánh sáng rơi
setInterval(() => {
    const light = document.createElement('div');
    light.className = 'light';
    light.style.left = Math.random() * 100 + '%';
    light.style.animationDuration = (Math.random() * 2 + 3) + 's';
    document.body.appendChild(light);
    setTimeout(() => light.remove(), 5000);
}, 500);

function updateProgress() {
    const progress = (currentStep / totalSteps) * 100;
    document.getElementById('progressBar').style.width = progress + '%';
}

function nextStep(step) {
    if (step === 1) {
        userName = document.getElementById('nameInput').value.trim();
        if (!userName) {
            alert('Nhập tên đi bạn! 🥺');
            return;
        }
        document.getElementById('userName1').textContent = userName;
        document.getElementById('userName2').textContent = userName;
    }

    document.getElementById('step' + step).classList.remove('active');
    currentStep = step + 1;
    document.getElementById('step' + currentStep).classList.add('active');
    updateProgress();
    createHeartBurst();
}

function createHeartBurst() {
    const emojis = ['💕', '💖', '💗', '💓', '💝', '✨', '⭐', '🌟'];
    for (let i = 0; i < 8; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart-burst';
        heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        heart.style.left = '50%';
        heart.style.top = '50%';
        const angle = (Math.PI * 2 * i) / 8;
        const distance = 150;
        heart.style.setProperty('--tx', Math.cos(angle) * distance + 'px');
        heart.style.setProperty('--ty', Math.sin(angle) * distance + 'px');
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 1000);
    }
}

let noButtonClicks = 0;
function runAway() {
    const btn = document.getElementById('noBtn');
    noButtonClicks++;
    
    if (noButtonClicks >= 3) {
        btn.textContent = 'OK, đồng ý! 💝';
        btn.onclick = sayYes;
        btn.style.background = 'linear-gradient(135deg, #11998e, #38ef7d)';
        return;
    }

    const messages = ['Chắc chưa? 🥺', 'Thử lại đi! 💕', 'Mình biết bạn muốn nói Có mà 😊'];
    btn.textContent = messages[noButtonClicks - 1];

    const maxX = window.innerWidth - 200;
    const maxY = window.innerHeight - 100;
    btn.style.position = 'fixed';
    btn.style.left = Math.random() * maxX + 'px';
    btn.style.top = Math.random() * maxY + 'px';
}

function sayYes() {
    document.getElementById('step3').classList.remove('active');
    document.getElementById('step4').classList.add('active');
    currentStep = 4;
    updateProgress();

    // Tạo mưa emoji
    const emojis = ['💕', '💖', '💗', '💓', '💝', '❤️', '🌹', '✨'];
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const emoji = document.createElement('div');
            emoji.className = 'emoji-rain';
            emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            emoji.style.left = Math.random() * 100 + '%';
            emoji.style.top = '-50px';
            emoji.style.animationDelay = '0s';
            document.body.appendChild(emoji);
            setTimeout(() => emoji.remove(), 4000);
        }, i * 100);
    }
}

updateProgress();