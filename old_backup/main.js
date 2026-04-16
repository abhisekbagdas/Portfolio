// Custom Cursor
const cursorDot = document.getElementById('cursorDot');
const cursorOutline = document.getElementById('cursorOutline');

let mouseX = 0, mouseY = 0;
let outlineX = 0, outlineY = 0;

const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;

if (!isTouchDevice) {
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;
    });

    function animateCursor() {
        outlineX += (mouseX - outlineX) * 0.15;
        outlineY += (mouseY - outlineY) * 0.15;

        cursorOutline.style.left = `${outlineX}px`;
        cursorOutline.style.top = `${outlineY}px`;

        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover effect for interactive elements
    const hoverElements = document.querySelectorAll('a, button, .project-card, .skill-tag');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => cursorOutline.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursorOutline.classList.remove('hover'));
    });
}

// custom click effect - creates a temporary cursor at the click location that fades out after 1 second
// document.body.append(cursor);


const createCursor = (x, y) => {
    const cursor = document.createElement('div');
    cursor.className = 'cursor';
    cursor.style.left = `${x}px`;
    cursor.style.top = `${y}px`;
    return cursor;
}

const removeCursorFromDom = cursor => {
    const timeout = setTimeout(() => {
        cursor.remove();
        clearTimeout(timeout);
    }, 1000);
}
window.addEventListener('click', event => {
    const cursor = createCursor(event.pageX, event.pageY);
    document.body.append(cursor);
    removeCursorFromDom(cursor);
});

// Text Scramble Effect
class TextScramble {
    constructor(el) {
        this.el = el;
        this.chars = '!<>-_\\/[]{}—=+*^?#________';
        this.originalText = el.innerText;
    }

    scramble() {
        let iteration = 0;
        const interval = setInterval(() => {
            this.el.innerText = this.originalText
                .split('')
                .map((letter, index) => {
                    if (index < iteration) {
                        return this.originalText[index];
                    }
                    return this.chars[Math.floor(Math.random() * this.chars.length)];
                })
                .join('');

            if (iteration >= this.originalText.length) {
                clearInterval(interval);
            }
            iteration += 1 / 3;
        }, 30);
    }
}

document.querySelectorAll('.scramble-text').forEach(el => {
    const scrambler = new TextScramble(el);
    el.addEventListener('mouseenter', () => scrambler.scramble());
});

// Navigation show/hide on scroll
let lastScroll = 0;
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        if (currentScroll > lastScroll) {
            navbar.classList.add('nav-hidden');
            navbar.classList.remove('nav-visible');
        } else {
            navbar.classList.remove('nav-hidden');
            navbar.classList.add('nav-visible');
        }
    } else {
        navbar.classList.add('nav-hidden');
    }

    lastScroll = currentScroll;
});

// Progress bar
const progressBar = document.getElementById('progressBar');
window.addEventListener('scroll', () => {
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = window.pageYOffset / scrollHeight;
    progressBar.style.transform = `scaleX(${progress})`;
});

// Mobile menu
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const menuLine1 = document.getElementById('menuLine1');
const menuLine2 = document.getElementById('menuLine2');
let menuOpen = false;

menuBtn.addEventListener('click', () => {
    menuOpen = !menuOpen;
    mobileMenu.classList.toggle('open');

    if (menuOpen) {
        menuLine1.style.transform = 'rotate(45deg) translateY(4px)';
        menuLine2.style.transform = 'rotate(-45deg) translateY(-4px)';
        menuLine2.style.opacity = '1';
    } else {
        menuLine1.style.transform = 'none';
        menuLine2.style.transform = 'none';
    }
});

document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
        menuOpen = false;
        mobileMenu.classList.remove('open');
        menuLine1.style.transform = 'none';
        menuLine2.style.transform = 'none';
    });
});

// Scroll reveal
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            if (entry.target.classList.contains('stagger-children')) {
                entry.target.classList.add('revealed');
            } else {
                entry.target.classList.add('revealed');
            }

            // Animate counters
            if (entry.target.querySelector('.counter')) {
                entry.target.querySelectorAll('.counter').forEach(counter => {
                    const target = parseInt(counter.dataset.target);
                    let current = 0;
                    const increment = target / 60;
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            counter.textContent = target + '+';
                            clearInterval(timer);
                        } else {
                            counter.textContent = Math.floor(current);
                        }
                    }, 30);
                });
            }
        }
    });
}, observerOptions);

document.querySelectorAll('.scroll-reveal, .stagger-children').forEach(el => {
    observer.observe(el);
});

// Magnetic buttons
const magneticElements = document.querySelectorAll('.magnetic');

if (!isTouchDevice) {
    magneticElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            el.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });

        el.addEventListener('mouseleave', () => {
            el.style.transform = 'translate(0, 0)';
        });
    });
}

// Form submission
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    const originalText = btn.dataset.text;
    btn.querySelector('span').textContent = 'Message Sent!';

    setTimeout(() => {
        btn.querySelector('span').textContent = originalText;
        e.target.reset();
    }, 3000);
});

// Smooth scroll for anchor links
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

// Parallax effect on scroll
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.animate-float');

    parallaxElements.forEach(el => {
        const speed = 0.5;
        el.style.transform = `translateY(${scrolled * speed}px)`;
    });
});
