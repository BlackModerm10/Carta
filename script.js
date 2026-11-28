// Elementos del DOM
const roseContainer = document.getElementById('roseContainer');
const letterContainer = document.getElementById('letterContainer');
const rose = document.querySelector('.rose');
const allPetals = document.querySelectorAll('.petal');
const outerPetals = document.querySelectorAll('.petal-outer');
const middlePetals = document.querySelectorAll('.petal-middle');
const innerPetals = document.querySelectorAll('.petal-inner');

// ===== ANIMACIONES CON ANIME.JS =====

// Animación de flotación de la rosa
anime({
    targets: '.rose',
    translateY: [
        { value: -12, duration: 2500 },
        { value: 0, duration: 2500 }
    ],
    easing: 'easeInOutSine',
    loop: true
});

// Animación de pulso en el texto
anime({
    targets: '.hint',
    scale: [
        { value: 1, duration: 1500 },
        { value: 1.08, duration: 1500 }
    ],
    opacity: [
        { value: 1, duration: 1500 },
        { value: 0.75, duration: 1500 }
    ],
    easing: 'easeInOutQuad',
    loop: true
});

// ===== INTERACTIVIDAD =====

// Evento de click en la rosa - transforma a carta
roseContainer.addEventListener('click', () => {
    // Desactivar pointer events inmediatamente
    roseContainer.style.pointerEvents = 'none';

    // DETENER TODAS las animaciones activas para evitar conflictos
    anime.remove('.rose');
    anime.remove('.hint');
    anime.remove(roseContainer);

    // Resetear filter a estado normal
    document.querySelector('.rose').style.filter = 'drop-shadow(0 10px 30px rgba(0, 0, 0, 0.4))';

    // Ahora animar la salida SIN interferencias
    anime({
        targets: roseContainer,
        scale: [1, 0],
        rotate: [0, 360],
        duration: 700,
        easing: 'easeInQuad',
        complete: function () {
            roseContainer.style.display = 'none';
        }
    });

    // Mostrar la carta
    setTimeout(() => {
        letterContainer.style.pointerEvents = 'auto';

        anime({
            targets: letterContainer,
            scale: [0, 1],
            rotateY: [90, 0],
            opacity: [0, 1],
            duration: 1200,
            easing: 'easeOutElastic(1, .7)'
        });

        anime({
            targets: '.letter',
            translateY: [50, 0],
            opacity: [0, 1],
            duration: 1000,
            easing: 'easeOutQuad'
        });

        anime({
            targets: '.letter-content p',
            translateX: [-50, 0],
            opacity: [0, 1],
            delay: anime.stagger(150, { start: 400 }),
            duration: 800,
            easing: 'easeOutQuad'
        });

        anime({
            targets: '.heart',
            scale: [
                { value: 1.3, duration: 400 },
                { value: 1, duration: 400 }
            ],
            delay: anime.stagger(200, { start: 600 }),
            loop: true,
            easing: 'easeInOutQuad'
        });

        createFloatingHearts();
    }, 400);
});

// ===== EFECTOS ADICIONALES =====

function createFloatingHearts() {
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            createHeart();
        }, i * 150);
    }
}

function createHeart() {
    const heart = document.createElement('div');
    heart.innerHTML = '💕';
    heart.style.position = 'fixed';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.top = '100vh';
    heart.style.fontSize = Math.random() * 25 + 15 + 'px';
    heart.style.opacity = '0';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '999';

    document.body.appendChild(heart);

    anime({
        targets: heart,
        translateY: '-130vh',
        translateX: (Math.random() - 0.5) * 300,
        opacity: [
            { value: 1, duration: 600 },
            { value: 0, duration: 2400, delay: 600 }
        ],
        rotate: Math.random() * 720 - 360,
        scale: [
            { value: 1, duration: 1500 },
            { value: 0.5, duration: 1500 }
        ],
        duration: 3500,
        easing: 'easeOutCubic',
        complete: function () {
            heart.remove();
        }
    });
}
