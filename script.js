// A veces los navegadores bloquean la música, esto ayuda a que suene al hacer clic
document.body.addEventListener('click', () => {
    const audio = document.getElementById('player');
    audio.play();
}, { once: true });