// 1. HERO VIDEO E SLIDES
const video = document.getElementById('heroVideo');
const slides = document.querySelectorAll('.carousel-item');
if (video) {
    video.addEventListener('timeupdate', () => {
        const t = video.currentTime;
        slides.forEach(s => s.classList.remove('active'));
        if (t < 5) slides[0].classList.add('active');
        else if (t < 9) slides[1].classList.add('active');
        else slides[2].classList.add('active');
    });
}

// 2. LÓGICA DE LOOP INFINITO (COM TRAVA MOBILE)
const grid = document.getElementById('plansGrid');
if (grid) {
    const originalCards = Array.from(grid.children);
    const gap = 25;

    // Clonagem para loop
    originalCards.forEach(card => grid.appendChild(card.cloneNode(true)));
    originalCards.forEach(card => grid.insertBefore(card.cloneNode(true), grid.firstChild));

    let cardWidth = originalCards[0].offsetWidth + gap;
    let currentIdx = originalCards.length;

    function moveCarousel() {
        // SÓ MOVE SE FOR DESKTOP (> 992px)
        if (window.innerWidth > 992) {
            currentIdx++;
            grid.style.transition = 'transform 0.5s ease-in-out';
            grid.style.transform = `translateX(-${currentIdx * cardWidth}px)`;

            grid.addEventListener('transitionend', () => {
                if (currentIdx >= originalCards.length * 2) {
                    grid.style.transition = 'none';
                    currentIdx = originalCards.length;
                    grid.style.transform = `translateX(-${currentIdx * cardWidth}px)`;
                }
            }, { once: true });
        } else {
            // No mobile, remove o movimento lateral para os cards empilharem
            grid.style.transform = 'none';
            grid.style.transition = 'none';
        }
    }

    setInterval(moveCarousel, 3000);

    window.addEventListener('resize', () => {
        if (window.innerWidth > 992) {
            cardWidth = originalCards[0].offsetWidth + gap;
            grid.style.transform = `translateX(-${currentIdx * cardWidth}px)`;
        } else {
            grid.style.transform = 'none';
        }
    });
}

// 3. MENU HAMBÚRGUER E SCROLL DO HEADER
function toggleMenu() {
    const nav = document.getElementById('main-nav');
    const btn = document.querySelector('.menu-mobile-btn');
    if (nav && btn) {
        nav.classList.toggle('active');
        btn.classList.toggle('active');
        document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : 'initial';
    }
}

window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if(header) header.classList.toggle('scrolled', window.scrollY > 100);
});

// 4. FAQ (ACCORDION)
document.querySelectorAll('.accordion-item button').forEach(button => {
    button.addEventListener('click', () => {
        button.parentElement.classList.toggle('active');
    });
});

// 5. AJUSTE DO HERO PARA MOBILE (RESOLVE AMONTOADO)
function ajustarHeroMobile() {
    if (window.innerWidth <= 768) {
        const heroElements = document.querySelectorAll('.hero-content *, .hero-content span');
        heroElements.forEach(el => {
            el.style.position = 'relative';
            el.style.top = 'auto';
            el.style.left = 'auto';
            el.style.transform = 'none';
            el.style.display = 'block';
        });
    }
}

// Inicia as correções do Hero
document.addEventListener('DOMContentLoaded', ajustarHeroMobile);
window.addEventListener('resize', ajustarHeroMobile);

// 6. LINHAS DE VELOCIDADE
setInterval(() => {
    const containers = document.querySelectorAll('.speed-container');
    containers.forEach(c => {
        const line = document.createElement('div');
        line.className = 'speed-line';
        line.style.width = (Math.random() * 30 + 10) + 'px';
        line.style.top = Math.random() * 100 + '%';
        line.style.right = '-10%';
        c.appendChild(line);
        line.animate([{ right: '-10%' }, { right: '110%' }], { duration: 400 }).onfinish = () => line.remove();
    });
}, 100);

// 7. LINKS EXTERNOS E FECHAMENTO DE MENU
document.querySelectorAll('a').forEach(link => {
    // Links externos
    const href = link.getAttribute('href');
    if (href && (href.startsWith('http') || href.includes('wa.me') || href.includes('whatsapp'))) {
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
    }
    // Fechar menu ao clicar (links internos)
    if (link.classList.contains('simples')) {
        link.addEventListener('click', () => {
            const nav = document.getElementById('main-nav');
            const btn = document.querySelector('.menu-mobile-btn');
            if (nav) nav.classList.remove('active');
            if (btn) btn.classList.remove('active');
            document.body.style.overflow = 'initial';
        });
    }
});