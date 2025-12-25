const envelope = document.getElementById('envelope-clickable');
const letterContainer = document.getElementById('letter-container');

// Envelope click handler
envelope.addEventListener('click', function() {
    letterContainer.style.display = 'flex';
    setTimeout(() => {
        letterContainer.classList.add('show');
    }, 10);
});