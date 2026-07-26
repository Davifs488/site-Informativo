// ==================== RAIN ANIMATION (HERO & CONTACT) ====================
function createRainCanvas(canvasId) {
    const rainCanvas = document.getElementById(canvasId);
    if (!rainCanvas) return;
    
    const rainCtx = rainCanvas.getContext('2d');

    function resizeRainCanvas() {
        rainCanvas.width = window.innerWidth;
        rainCanvas.height = window.innerHeight;
    }
    resizeRainCanvas();
    window.addEventListener('resize', resizeRainCanvas);

    // Gotas de chuva
    const raindrops = [];

    class Raindrop {
        constructor() {
            this.x = Math.random() * rainCanvas.width;
            this.y = Math.random() * rainCanvas.height - rainCanvas.height;
            this.length = Math.random() * 15 + 10;
            this.width = Math.random() * 2 + 1;
            this.speed = Math.random() * 4 + 5;
            this.opacity = Math.random() * 0.5 + 0.3;
        }

        update() {
            this.y += this.speed;
            if (this.y > rainCanvas.height) {
                this.y = -this.length;
                this.x = Math.random() * rainCanvas.width;
            }
        }

        draw() {
            rainCtx.strokeStyle = `rgba(255, 255, 255, ${this.opacity})`;
            rainCtx.lineWidth = this.width;
            rainCtx.lineCap = 'round';
            rainCtx.beginPath();
            rainCtx.moveTo(this.x, this.y);
            rainCtx.lineTo(this.x, this.y + this.length);
            rainCtx.stroke();
        }
    }

    // Criar gotas de chuva iniciais
    for (let i = 0; i < 100; i++) {
        raindrops.push(new Raindrop());
    }

    // Animar chuva
    function animateRain() {
        rainCtx.clearRect(0, 0, rainCanvas.width, rainCanvas.height);
        
        // Camada de bruma
        rainCtx.fillStyle = 'rgba(99, 102, 241, 0.05)';
        rainCtx.fillRect(0, 0, rainCanvas.width, rainCanvas.height);

        // Desenhar e atualizar gotas
        for (let raindrop of raindrops) {
            raindrop.update();
            raindrop.draw();
        }

        requestAnimationFrame(animateRain);
    }
    animateRain();

    // Adicionar mais gotas ocasionalmente
    setInterval(() => {
        if (raindrops.length < 150) {
            raindrops.push(new Raindrop());
        }
    }, 100);
}

// Inicializar chuva no hero
createRainCanvas('rainCanvas');

// Inicializar chuva no contact
createRainCanvas('stormRainCanvas');

// ==================== MENU MOBILE ====================
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Fechar menu ao clicar em um link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
}

// ==================== SCROLL REVEAL ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar elementos com fade-in
document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// ==================== ANIMAÇÃO DE SKILL BARS ====================
let skillsAnimated = false;

window.addEventListener('scroll', () => {
    const skillsSection = document.querySelector('.skills');
    
    if (!skillsAnimated && skillsSection) {
        const rect = skillsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            animateSkillBars();
            skillsAnimated = true;
        }
    }
});

function animateSkillBars() {
    document.querySelectorAll('.skill-progress').forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';
        bar.offsetHeight; // Trigger reflow
        setTimeout(() => {
            bar.style.transition = 'width 1.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
            bar.style.width = width;
        }, 100);
    });
}

// ==================== FORMULÁRIO DE CONTATO ====================
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;

        try {
            // Usando FormSubmit.co (gratuito e sem configuração)
            const response = await fetch('https://formsubmit.co/seu.email@gmail.com', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: new URLSearchParams({
                    name: name,
                    email: email,
                    subject: subject,
                    message: message,
                    _subject: `Novo contato de ${name}`,
                    _captcha: false
                })
            });

            if (response.ok) {
                showMessage('formMessage', 'Mensagem enviada com sucesso! 🎉', 'success');
                contactForm.reset();
            } else {
                showMessage('formMessage', 'Erro ao enviar. Tente novamente.', 'error');
            }
        } catch (error) {
            showMessage('formMessage', 'Erro ao enviar. Verifique sua conexão.', 'error');
        }
    });
}

// ==================== FORMULÁRIO NEWSLETTER ====================
const newsletterForm = document.getElementById('newsletterForm');
const newsMessage = document.getElementById('newsMessage');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = document.getElementById('newsName').value;
        const email = document.getElementById('newsEmail').value;

        try {
            const response = await fetch('https://formsubmit.co/seu.email@gmail.com', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: new URLSearchParams({
                    _subject: `Nova Inscrição Newsletter - ${name}`,
                    name: name,
                    email: email,
                    tipo: 'Newsletter Inscription',
                    _captcha: false
                })
            });

            if (response.ok) {
                showMessage('newsMessage', 'Cadastro realizado! Obrigado pela visita! 🙏', 'success');
                newsletterForm.reset();
            } else {
                showMessage('newsMessage', 'Erro ao cadastrar. Tente novamente.', 'error');
            }
        } catch (error) {
            showMessage('newsMessage', 'Erro ao cadastrar. Tente novamente.', 'error');
        }
    });
}

// ==================== FUNÇÃO AUXILIAR ====================
function showMessage(elementId, message, type) {
    const messageEl = document.getElementById(elementId);
    if (messageEl) {
        messageEl.textContent = message;
        messageEl.className = `form-message ${type}`;
        messageEl.style.display = 'block';

        // Remover mensagem após 5 segundos
        setTimeout(() => {
            messageEl.style.display = 'none';
        }, 5000);
    }
}

// ==================== VALIDAÇÃO DE EMAIL ====================
function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Validar ao digitar
const emailInput = document.getElementById('email');
if (emailInput) {
    emailInput.addEventListener('input', function() {
        if (this.value && !isValidEmail(this.value)) {
            this.style.borderColor = '#ef4444';
        } else {
            this.style.borderColor = 'rgba(99, 102, 241, 0.3)';
        }
    });
}

const newsEmailInput = document.getElementById('newsEmail');
if (newsEmailInput) {
    newsEmailInput.addEventListener('input', function() {
        if (this.value && !isValidEmail(this.value)) {
            this.style.borderColor = '#ef4444';
        } else {
            this.style.borderColor = 'rgba(99, 102, 241, 0.3)';
        }
    });
}

// ==================== SUAVIZAR SCROLL ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==================== INICIALIZAÇÃO ====================
console.log('🚀 Portfolio de Davifs488 carregado com sucesso!');
console.log('📧 Envie um email para mais informações');
console.log('💬 Conecte-se no WhatsApp para uma conversa rápida');
console.log('🎨 Aproveite os efeitos animados do site!');
