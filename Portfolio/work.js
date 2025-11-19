// Fade-in animation for work cards
const workCards = document.querySelectorAll('.work-card');
<button onclick="window.open('https://example.com', '_blank')">Open in New Tab</button>
function showWorkCards() {
    workCards.forEach(card => {
        const cardPos = card.getBoundingClientRect().top;
        const screenPos = window.innerHeight / 1.2;

        if (cardPos < screenPos) {
            card.classList.add('show');
        }
    });
}

window.addEventListener('scroll', showWorkCards);
