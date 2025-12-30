// Configuration
const RAMADAN_DATE = new Date("2026-02-18T00:00:00+05:00"); // PKT (UTC+5)
const ISLAMIC_QUOTES = [
    { text: "Ramadan is the month whose beginning is mercy, whose middle is forgiveness and whose end is freedom from fire.", source: "Prophet Muhammad (PBUH)" },
    { text: "O you who have believed, decreed upon you is fasting as it was decreed upon those before you that you may become righteous.", source: "Quran 2:183" },
    { text: "When Ramadan enters, the gates of Paradise are opened, the gates of Hellfire are closed and the devils are chained.", source: "Al-Bukhari & Muslim" },
    { text: "He has left his food, drink and desires for My sake. The fast is for Me. So I will reward (the fasting person) for it and the reward of good deeds is multiplied ten times.", source: "Hadith Qudsi" }
];

// DOM Elements
const dEl = document.getElementById('days');
const hEl = document.getElementById('hours');
const mEl = document.getElementById('minutes');
const sEl = document.getElementById('seconds');
const quoteTextEl = document.getElementById('quote-text');
const quoteSourceEl = document.getElementById('quote-source');
const countdownContainer = document.getElementById('countdown');
const messageContainer = document.getElementById('finished-message');

function updateCountdown() {
    const now = new Date();
    const diff = RAMADAN_DATE - now;

    if (diff <= 0) {
        if (countdownContainer) countdownContainer.style.display = 'none';
        if (messageContainer) {
            messageContainer.style.display = 'block';
            messageContainer.innerHTML = "<h1>Ramadan Mubarak! 🌙</h1><p>May Allah accept our fasting and prayers.</p>";
        }
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    // Update DOM with animation check
    updateElement(dEl, days);
    updateElement(hEl, hours);
    updateElement(mEl, minutes);
    updateElement(sEl, seconds);
}

function updateElement(el, value) {
    if (!el) return;
    // Add zero padding
    const formatted = value < 10 ? `0${value}` : value;
    if (el.innerText !== formatted.toString()) {
        el.innerText = formatted;
        // Optional: Trigger small animation class here if desired
    }
}

// Quote Rotation
let currentQuoteIndex = 0;
function rotateQuote() {
    if (!quoteTextEl || !quoteSourceEl) return;

    // Fade out
    const container = document.querySelector('.quote-container');
    container.style.opacity = '0';
    container.style.transition = 'opacity 0.5s ease';

    setTimeout(() => {
        currentQuoteIndex = (currentQuoteIndex + 1) % ISLAMIC_QUOTES.length;
        quoteTextEl.innerText = `"${ISLAMIC_QUOTES[currentQuoteIndex].text}"`;
        quoteSourceEl.innerText = `- ${ISLAMIC_QUOTES[currentQuoteIndex].source}`;

        // Fade in
        container.style.opacity = '1';
    }, 500);
}

// Particle System
function createParticles() {
    const particlesContainer = document.querySelector('.particles');
    if (!particlesContainer) return;

    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');

        // Random positioning
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;

        // Random size
        const size = Math.random() * 5 + 2;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;

        // Random delay
        particle.style.animationDelay = `${Math.random() * 20}s`;

        particlesContainer.appendChild(particle);
    }
}

// Initialize
setInterval(updateCountdown, 1000);
updateCountdown();
setInterval(rotateQuote, 10000); // Change quote every 10 seconds
document.addEventListener('DOMContentLoaded', createParticles);
