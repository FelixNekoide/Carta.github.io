const envelope = document.querySelector('.envelope-wrapper');
const letters = document.querySelectorAll('.letter');

document.addEventListener('click', (e) => {
    if (
        e.target.matches(".envelope") || 
        e.target.matches(".tap-right") || 
        e.target.matches(".tap-left") || 
        e.target.matches(".heart")
    ) {
        envelope.classList.toggle('flap');

        if (envelope.classList.contains('flap')) {
            // Mostrar las cartas una por una
            setTimeout(() => {
                letters.forEach((letter, i) => {
                    setTimeout(() => {
                        letter.classList.add('show');
                    }, i * 300);
                });
            }, 1000);
        } else {
            // Si se cierra el sobre
            letters.forEach(letter => {
                letter.classList.remove('show');
            });
        }
    }
});
