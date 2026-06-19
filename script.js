document.addEventListener('DOMContentLoaded', () => {
    // --- Elements ---
    const bgMusic = document.getElementById('bg-music');
    const startBtn = document.getElementById('btn-start');
    const countdownDisplay = document.getElementById('countdown-display');
    const landingScreen = document.getElementById('screen-landing');
    const heroScreen = document.getElementById('screen-hero');
    const celebrateBtn = document.getElementById('btn-celebrate');
    const profilePhoto = document.getElementById('profile-photo');
    const navDock = document.getElementById('main-nav');
    const flames = document.querySelectorAll('.flame');
    const smokes = document.querySelectorAll('.smoke');

    // --- 1. START EXPERIENCE ---
    startBtn.addEventListener('click', () => {
        startBtn.style.display = 'none';
        countdownDisplay.classList.remove('hidden');
        bgMusic.volume = 0.6;
        bgMusic.play().catch(e => console.log("Audio Playback Failed:", e));
        runCountdown();
    });

    // --- 2. COUNTDOWN LOGIC ---
    function runCountdown() {
        let count = 6;
        countdownDisplay.innerText = count;

        const timer = setInterval(() => {
            count--;
            if (count > 0) {
                countdownDisplay.innerText = count;
                countdownDisplay.style.transform = "scale(1.2)";
                setTimeout(() => countdownDisplay.style.transform = "scale(1)", 200);
            } else {
                clearInterval(timer);
                countdownDisplay.innerText = "0";
                triggerConfetti(0.5);
                setTimeout(() => {
                    landingScreen.classList.remove('active');
                    heroScreen.classList.add('active');
                    triggerConfetti(1);
                }, 800);
            }
        }, 1000);
    }

    // --- 3. CELEBRATION LOGIC ---
    celebrateBtn.addEventListener('click', () => {
        const duration = 3000;
        const end = Date.now() + duration;

        (function frame() {
            confetti({
                particleCount: 5, angle: 60, spread: 55, origin: { x: 0 },
                colors: ['#FFD700', '#1e3c72', '#ffffff']
            });
            confetti({
                particleCount: 5, angle: 120, spread: 55, origin: { x: 1 },
                colors: ['#FFD700', '#1e3c72', '#ffffff']
            });
            if (Date.now() < end) requestAnimationFrame(frame);
        }());

        flames.forEach(f => f.style.display = 'none');
        smokes.forEach(s => s.classList.add('rise'));
        profilePhoto.classList.add('show');
        celebrateBtn.style.display = 'none';
        navDock.classList.remove('hidden');
    });

    // --- 4. LIGHTBOX LOGIC ---
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');

    // Function to open (Global so HTML can see it)
    window.openLightbox = function(cardElement) {
        // Find the image inside the clicked card
        const img = cardElement.querySelector('img');
        if(img) {
            lightboxImg.src = img.src;
            lightbox.classList.remove('hidden');
            setTimeout(() => lightbox.classList.add('show'), 10);
        }
    };

    // Function to close
    window.closeLightbox = function() {
        lightbox.classList.remove('show');
        setTimeout(() => lightbox.classList.add('hidden'), 300);
    };

    // Helper: Confetti
    function triggerConfetti(multiplier) {
        confetti({
            particleCount: 100 * multiplier,
            spread: 70,
            origin: { y: 0.6 }
        });
    }
});

// --- GLOBAL NAVIGATION ---
window.switchScreen = function(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    
    // Slight delay to ensure opacity transition works
    const target = document.getElementById(screenId);
    if(target) {
        // Scroll to top when switching screens
        target.scrollTop = 0;
        setTimeout(() => target.classList.add('active'), 100);
    }
}