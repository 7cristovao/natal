// Criar efeito de neve
function createSnow() {
    const snowContainer = document.querySelector('.snow-container');
    const snowflakes = ['❄', '❅', '❆'];
    
    for (let i = 0; i < 50; i++) {
        const snowflake = document.createElement('div');
        snowflake.className = 'snowflake';
        snowflake.textContent = snowflakes[Math.floor(Math.random() * snowflakes.length)];
        snowflake.style.left = Math.random() * 100 + '%';
        snowflake.style.animationDuration = (Math.random() * 3 + 2) + 's';
        snowflake.style.animationDelay = Math.random() * 2 + 's';
        snowflake.style.opacity = Math.random() * 0.5 + 0.5;
        snowContainer.appendChild(snowflake);
    }
}

// Controlar o cartão
const card = document.getElementById('card');
const closeBtn = document.getElementById('closeBtn');

// Abrir cartão ao clicar
card.addEventListener('click', function(e) {
    // Não fechar se clicar no botão de fechar (será tratado separadamente)
    if (e.target === closeBtn) return;
    
    if (!card.classList.contains('flipped')) {
        card.classList.add('flipped');
    }
});

// Fechar cartão ao clicar no botão
closeBtn.addEventListener('click', function(e) {
    e.stopPropagation(); // Prevenir que o evento chegue ao card
    card.classList.remove('flipped');
});

// Adicionar efeito de hover nos ornamentos
document.addEventListener('DOMContentLoaded', function() {
    const ornaments = document.querySelectorAll('.ornament');
    
    ornaments.forEach(ornament => {
        ornament.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.3)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        ornament.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // Adicionar interatividade às luzes
    const lights = document.querySelectorAll('.light');
    lights.forEach((light, index) => {
        light.addEventListener('click', function() {
            this.style.animation = 'none';
            setTimeout(() => {
                this.style.animation = 'glow 2s ease-in-out infinite';
            }, 10);
        });
    });
});

// Adicionar efeito de parallax suave nos textos flutuantes
let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', function(e) {
    mouseX = e.clientX / window.innerWidth;
    mouseY = e.clientY / window.innerHeight;
    
    const floatingTexts = document.querySelectorAll('.floating-text span');
    floatingTexts.forEach((text, index) => {
        const speed = (index + 1) * 0.5;
        const x = (mouseX - 0.5) * speed * 20;
        const y = (mouseY - 0.5) * speed * 20;
        text.style.transform = `translate(${x}px, ${y}px)`;
    });
});

// Adicionar suporte para touch em dispositivos móveis
let touchStartX = 0;
let touchStartY = 0;

card.addEventListener('touchstart', function(e) {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
});

card.addEventListener('touchend', function(e) {
    if (!touchStartX || !touchStartY) return;
    
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;
    
    const diffX = touchStartX - touchEndX;
    const diffY = touchStartY - touchEndY;
    
    // Se o movimento foi principalmente horizontal e significativo
    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
        if (diffX > 0 && !card.classList.contains('flipped')) {
            // Swipe left - abrir
            card.classList.add('flipped');
        } else if (diffX < 0 && card.classList.contains('flipped')) {
            // Swipe right - fechar
            card.classList.remove('flipped');
        }
    }
    
    touchStartX = 0;
    touchStartY = 0;
});

// Inicializar neve quando a página carregar
window.addEventListener('load', function() {
    createSnow();
    
    // Adicionar animação de entrada
    card.style.opacity = '0';
    card.style.transform = 'scale(0.8)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    
    setTimeout(() => {
        card.style.opacity = '1';
        card.style.transform = 'scale(1)';
    }, 100);
});

// Adicionar efeito de brilho nas luzes periodicamente
setInterval(function() {
    const lights = document.querySelectorAll('.light');
    const randomLight = lights[Math.floor(Math.random() * lights.length)];
    randomLight.style.boxShadow = '0 0 30px ' + getComputedStyle(randomLight).backgroundColor;
    
    setTimeout(() => {
        randomLight.style.boxShadow = '';
    }, 300);
}, 2000);

// Adicionar confetes ao abrir o cartão
function createConfetti() {
    const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'];
    const confettiCount = 30;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '1000';
        confetti.style.animation = `confettiFall ${Math.random() * 2 + 2}s linear forwards`;
        
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 4000);
    }
}

// Adicionar animação de confete via CSS dinâmico
const style = document.createElement('style');
style.textContent = `
    @keyframes confettiFall {
        to {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Observar quando o cartão é aberto para criar confetes
const observer = new MutationObserver(function(mutations) {
    mutations.forEach(function(mutation) {
        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
            if (card.classList.contains('flipped')) {
                createConfetti();
            }
        }
    });
});

observer.observe(card, {
    attributes: true,
    attributeFilter: ['class']
});

